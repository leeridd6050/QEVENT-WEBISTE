import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import FloralAccent from '../components/FloralAccent';

const FALLBACK_IMAGES = {
  weddings:
    'https://ik.imagekit.io/r005dd/q%20envents/weddings/Screenshot%202026-12-01%20190052.png?updatedAt=1798441857329',
  social:
    'https://ik.imagekit.io/r005dd/q%20envents/envents/Screenshot%202026-12-01%20190252.png?updatedAt=1798441776254',
  kids:
    'https://ik.imagekit.io/r005dd/q%20envents/birthday/Screenshot%202026-12-01%20192852.png?updatedAt=1798441820115',
  birthdays:
    'https://ik.imagekit.io/r005dd/q%20envents/birthday/Screenshot%202026-12-01%20192904.png?updatedAt=1798441820037',
};

const SERVICE_SECTIONS = [
  {
    id: 'weddings',
    dropCap: 'W',
    titleRest: 'eddings',
    accentBg: 'rgba(184, 212, 240, 0.72)', // Sky Blue
    sectionBg: 'linear-gradient(180deg, var(--color-ivory) 0%, var(--color-sky-mist) 100%)',
    imageKey: 'weddings',
    linkTo: '/our-work?section=weddings',
    paragraphs: [
      'Our passion is to help make it yours, in a way that you will remember forever. Relive the celebration of love, a tapestry of unforgettable moments. We have been building our reputation for years, perfecting the art of incomparable weddings. Working with the best partners, we are collaborative, creative, and seek out those moments that require experience. We know the months and weeks before the wedding are for you — to be as special as the day itself. And that day? Well, at some time during the wedding, a memory will light up the faces of everyone. At last, there is no hesitation — dreaming is a dream. Between storybooks and reality, between magic and magic, your day is everything you ever dreamed of. And more.',
    ],
    listIntro: "Here's a detailed list of the services we offer for your wedding:",
    list: [
      'Destination Wedding Management',
      'Venue Selection, Negotiation & Coordination',
      'Invitation Design / Gifting',
      'Conceptualising the wedding events / themes',
      'Decor / Designing',
      'Sound, Light & Production',
      'Entertainment / Artist Management',
      'Logistics & Hospitality',
    ],
  },
  {
    id: 'social',
    dropCap: 'S',
    titleRest: 'ocial',
    accentBg: 'rgba(176, 185, 90, 0.56)', // Olive Sage Leaf
    sectionBg: 'linear-gradient(180deg, var(--color-sky-mist) 0%, var(--color-lilac-mist) 100%)',
    quote: 'THERE WILL NEVER BE ANOTHER YOU, NOR ANOTHER EVENT JUST LIKE THIS.',
    imageKey: 'social',
    linkTo: '/our-work?section=envents',
    paragraphs: [
      'We are humbled to be able to contribute to an evening that might be one of the most special nights of someone’s life. To help make the memory of a lifetime is a dream come true.',
      'We have curated and produced entire days and even weekends for groups of family and friends — with movie nights, games, stargazing nights, secret suppers, intimate dinners, picnics, proposals, and unexpected experiences that surprise and delight. Think of us for any moment that makes you feel like celebrating. We have heard more than once from a client, “that was the best time of my life.” And they meant it literally. It would be our great joy to do the same for you.',
    ],
  },
  {
    id: 'kids-parties',
    dropCap: 'K',
    titleRest: "id's Parties",
    accentBg: 'rgba(189, 43, 111, 0.34)', // Tulip Rose
    sectionBg: 'linear-gradient(180deg, var(--color-lilac-mist) 0%, var(--color-blush-mist) 100%)',
    quote: "BRINGING A SMILE TO YOUR CHILD'S FACE IS SPECIAL TO US.",
    imageKey: 'kids',
    linkTo: '/our-work?section=birthday',
    paragraphs: [
      'Birthday parties are like road trips — getting there is half the fun. Deciding on the theme, decorations, and activities, we make the days leading up to the event seem like part of the celebration itself.',
      'But remember, even a simple party requires planning. The sooner you start organizing, the easier.',
    ],
    tip: 'Tip: call us now!',
  },
  {
    id: 'birthday-parties',
    dropCap: 'B',
    titleRest: 'irthday Parties',
    accentBg: 'rgba(247, 224, 143, 0.72)', // Buttercup Yellow
    sectionBg: 'linear-gradient(180deg, var(--color-blush-mist) 0%, var(--color-peach-mist) 100%)',
    imageKey: 'birthdays',
    linkTo: '/our-work?section=birthday',
    paragraphs: [
      'Birthday parties are like road trips — getting there is half the fun. Deciding on the theme, decorations, and activities, we make the days leading up to the event seem like part of the celebration itself.',
      'But remember, even a simple party requires planning. The sooner you start organizing, the easier.',
    ],
    tip: 'Tip: call us now!',
  },
];

export default function ServicesPage() {
  const [images, setImages] = useState(FALLBACK_IMAGES);
  const { openConsultation } = useModal();

  useEffect(() => {
    api
      .getMediaAll()
      .then((res) => {
        const g = res?.groups;
        if (!g) return;
        setImages({
          weddings: g.weddings?.[1]?.url || g.weddings?.[0]?.url || FALLBACK_IMAGES.weddings,
          social: g.envents?.[0]?.url || FALLBACK_IMAGES.social,
          kids: g.birthday?.[6]?.url || g.birthday?.[0]?.url || FALLBACK_IMAGES.kids,
          birthdays: g.birthday?.[7]?.url || g.birthday?.[1]?.url || FALLBACK_IMAGES.birthdays,
        });
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      {/* Minimal Editorial Header */}
      <section className="page-hero">
        <FloralAccent position="top-left" size={185} opacity={0.32} light />
        <FloralAccent position="bottom-right" size={185} opacity={0.32} light />
        <div className="container" style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">Services</span>
          <h1 className="heading-xl heading-light">
            Events We <span className="italic-apricot">Organize</span>
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            Every celebration is thoughtfully imagined, styled, and executed with warmth, artistry,
            and effortless flow.
          </p>
        </div>
      </section>

      {/* Editorial Heading matching reference drop-cap style */}
      <div
        style={{
          background: 'var(--color-ivory)',
          paddingTop: 'clamp(3.25rem, 6vw, 4.75rem)',
          paddingBottom: '1rem',
        }}
      >
        <div className="container" style={{ maxWidth: 1120 }}>
          <h2 className="service-page-title">
            <span className="service-dropcap-main">E</span>
            <span className="service-title-rest">vents We Organize</span>
          </h2>
        </div>
      </div>

      {/* Flowing Open Editorial Service Rows (NO cards, NO ticks, NO pill clutter) */}
      {SERVICE_SECTIONS.map((srv) => (
        <section
          key={srv.id}
          id={srv.id}
          className="service-flow-section"
          style={{ background: srv.sectionBg }}
        >
          <FloralAccent position="bottom-right" size={170} opacity={0.3} />

          <div className="container" style={{ maxWidth: 1120, position: 'relative', zIndex: 1 }}>
            <div className="service-flow-row">
              {/* Left photo with offset solid palette block */}
              <div className="service-flow-media">
                <div
                  className="service-offset-block"
                  style={{ background: srv.accentBg }}
                  aria-hidden="true"
                />
                <div className="service-photo-wrap">
                  <img
                    src={images[srv.imageKey]}
                    alt={`${srv.dropCap}${srv.titleRest}`}
                  />
                </div>
              </div>

              {/* Right clean editorial copy */}
              <div className="service-flow-text">
                <h3 className="service-row-heading">
                  <span className="service-dropcap">{srv.dropCap}</span>
                  <span className="service-heading-rest">{srv.titleRest}</span>
                </h3>

                {srv.quote && (
                  <p className="service-quote">{srv.quote}</p>
                )}

                <div className="service-paragraphs">
                  {srv.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {srv.listIntro && (
                  <p className="service-list-intro">{srv.listIntro}</p>
                )}

                {srv.list && (
                  <ul className="service-dot-list">
                    {srv.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {srv.tip && (
                  <button
                    type="button"
                    className="service-tip"
                    onClick={() => openConsultation('Private Celebration')}
                  >
                    {srv.tip}
                  </button>
                )}

                <div style={{ marginTop: '1.5rem' }}>
                  <Link to={srv.linkTo} className="service-see-more">
                    See More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
