import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_FILE = path.resolve(__dirname, '../data/media-cache.json');
const PUBLIC_IMAGES_DIR = path.resolve(__dirname, '../../client/public/images');
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

const router = Router();

const SUBFOLDERS = ['team', 'envents', 'birthday', 'weddings'];

function readLocalFolder(folderName) {
  const dir = path.join(PUBLIC_IMAGES_DIR, folderName);
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && IMAGE_EXTS.has(path.extname(entry.name).toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
    .map((entry, idx) => {
      const url = `/images/${folderName}/${encodeURIComponent(entry.name)}`;
      return {
        fileId: `local-${folderName}-${idx}-${entry.name}`,
        name: entry.name,
        filePath: url,
        url,
        thumbnail: url,
        fileType: 'image',
      };
    });
}

async function fetchImageKitFolder(folderPath, privateKey) {
  const auth = Buffer.from(`${privateKey}:`).toString('base64');
  const apiUrl = new URL('https://api.imagekit.io/v1/files');
  apiUrl.searchParams.set('path', folderPath);
  apiUrl.searchParams.set('limit', '100');
  apiUrl.searchParams.set('fileType', 'image');
  apiUrl.searchParams.set('sort', 'DESC_CREATED');

  const response = await fetch(apiUrl.toString(), {
    headers: {
      Authorization: `Basic ${auth}`,
    },
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    const err = new Error(`ImageKit API error (${response.status}) for "${folderPath}"`);
    err.status = response.status;
    err.detail = detail.slice(0, 300);
    throw err;
  }

  const rawFiles = await response.json();
  return (Array.isArray(rawFiles) ? rawFiles : []).map((f) => ({
    fileId: f.fileId,
    name: f.name,
    filePath: f.filePath,
    url: f.url,
    thumbnail: f.thumbnail,
    fileType: f.fileType,
    width: f.width,
    height: f.height,
    size: f.size,
    createdAt: f.createdAt,
  }));
}

// GET /api/media/all — serves local /images/{weddings,envents,birthday,team} folders first, with ImageKit fallback
router.get('/all', async (_req, res) => {
  const localGroups = Object.fromEntries(
    SUBFOLDERS.map((name) => [name, readLocalFolder(name)])
  );
  const localPortfolioCount =
    localGroups.weddings.length + localGroups.envents.length + localGroups.birthday.length;

  if (localPortfolioCount > 0) {
    const counts = Object.fromEntries(
      SUBFOLDERS.map((name) => [name, localGroups[name].length])
    );
    return res.json({
      configured: true,
      source: 'local',
      counts,
      total: Object.values(counts).reduce((a, b) => a + b, 0),
      groups: localGroups,
    });
  }

  const privateKey = (process.env.IMAGEKIT_PRIVATE_KEY || '').trim();
  const baseFolder = (process.env.IMAGEKIT_FOLDER || '/q envents').replace(/\/+$/, '');
  const urlEndpoint = (process.env.IMAGEKIT_URL_ENDPOINT || '').trim();

  if (!privateKey) {
    return res.json({
      configured: false,
      baseFolder,
      folders: SUBFOLDERS,
      urlEndpoint,
      message: 'Add IMAGEKIT_PRIVATE_KEY and IMAGEKIT_URL_ENDPOINT to server/.env and restart.',
      groups: { team: [], envents: [], birthday: [], weddings: [] },
    });
  }

  try {
    const results = await Promise.all(
      SUBFOLDERS.map(async (name) => {
        const files = await fetchImageKitFolder(`${baseFolder}/${name}`, privateKey);
        return [name, files];
      })
    );
    const groups = Object.fromEntries(results);
    const counts = Object.fromEntries(results.map(([k, v]) => [k, v.length]));
    const payload = {
      configured: true,
      baseFolder,
      urlEndpoint,
      counts,
      total: Object.values(counts).reduce((a, b) => a + b, 0),
      groups,
    };
    try {
      fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
      fs.writeFileSync(CACHE_FILE, JSON.stringify(payload, null, 2), 'utf8');
    } catch (cacheErr) {
      console.warn('[ImageKit Cache Write Warning]', cacheErr.message);
    }
    return res.json(payload);
  } catch (err) {
    console.error('[ImageKit Error]', err);
    if (fs.existsSync(CACHE_FILE)) {
      try {
        const cached = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
        return res.json({ ...cached, cached: true });
      } catch (cacheErr) {
        console.warn('[ImageKit Cache Read Warning]', cacheErr.message);
      }
    }
    return res.status(err.status || 502).json({
      configured: true,
      error: err.message,
      detail: err.detail || '',
      groups: { team: [], envents: [], birthday: [], weddings: [] },
    });
  }
});

// GET /api/media — lists files from a specific ImageKit folder
router.get('/', async (req, res) => {
  const privateKey = (process.env.IMAGEKIT_PRIVATE_KEY || '').trim();
  const folder = String(req.query.path || process.env.IMAGEKIT_FOLDER || '/q envents').trim();
  const urlEndpoint = (process.env.IMAGEKIT_URL_ENDPOINT || '').trim();

  if (!privateKey) {
    return res.json({
      configured: false,
      folder,
      urlEndpoint,
      message:
        'ImageKit is not connected yet. Add IMAGEKIT_PRIVATE_KEY and IMAGEKIT_URL_ENDPOINT to server/.env and restart the server.',
      files: [],
    });
  }

  try {
    const files = await fetchImageKitFolder(folder, privateKey);
    return res.json({
      configured: true,
      folder,
      urlEndpoint,
      count: files.length,
      files,
    });
  } catch (err) {
    console.error('[ImageKit Error]', err);
    return res.status(err.status || 502).json({
      configured: true,
      error: err.message,
      detail: err.detail || '',
      files: [],
    });
  }
});

export default router;
