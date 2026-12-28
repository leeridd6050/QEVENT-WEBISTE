import { Router } from 'express';

const router = Router();

const SUBFOLDERS = ['team', 'envents', 'birthday', 'weddings'];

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

// GET /api/media/all — fetches all 4 subfolders inside /q envents grouped by category
router.get('/all', async (_req, res) => {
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
    return res.json({
      configured: true,
      baseFolder,
      urlEndpoint,
      counts,
      total: Object.values(counts).reduce((a, b) => a + b, 0),
      groups,
    });
  } catch (err) {
    console.error('[ImageKit Error]', err);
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
