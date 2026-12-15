/* ---------------- Content (shared by all templates) ---------------- */
/* =====================================================================
   SCHOOL ASSETS
   Banner and gallery photos are managed from the team site (login.panchajanyaschool.in).
   The page receives them from index.php in the #pjs-data block. The bundled files below are
   used only until the first photos are uploaded there.
   ===================================================================== */
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SERVER = (() => {
  try {
    const el = document.getElementById('pjs-data');
    const d = el ? JSON.parse(el.textContent) : {};
    const list = (k) => (Array.isArray(d[k]) ? d[k] : []);
    // ytPlaylist: used only by the static GitHub preview, which cannot read the channel feed.
    const yt = typeof d.ytPlaylist === 'string' && /^[A-Za-z0-9_-]{10,40}$/.test(d.ytPlaylist) ? d.ytPlaylist : '';
    const pr = d.principal && typeof d.principal === 'object' && d.principal.body ? d.principal : null;
    return { banners: list('banners'), albums: list('albums'), videos: list('videos'), testimonials: list('testimonials'), ytPlaylist: yt, principal: pr };
  } catch (e) {
    return { banners: [], albums: [], videos: [], testimonials: [], ytPlaylist: '', principal: null };
  }
})();
const ASSETS = {
  logo: 'assets/images/panchajanya-logo.webp',
  building: 'assets/images/school-building.jpg',
  building2: 'assets/images/school-campus-2.webp',
  banners: [
    { src: 'assets/images/banner-wide-1.webp', label: 'Panchajanya School, recognised by the Govt. of Telangana' },
    { src: 'assets/images/banner-wide-2.webp', label: 'Panchajanya Educational Academy – special academic programmes' },
    { src: 'assets/images/banner-wide-3.webp', label: 'Panchajanya Yoga Studio' }
  ],
  posters: [
    { src: 'assets/images/poster-1.webp', label: 'Admissions open – unique features of Panchajanya' },
    { src: 'assets/images/poster-2.webp', label: 'Open admission 2026–2027 – our facilities and why choose us' }
  ]
};

const U = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w || 1600}&q=80`;
const P = {
  group:     'photo-1524069290683-0457abfe42c3',
  classroom: 'photo-1692269725836-fbd72e98883f',
  girlsDesk: 'photo-1692269725911-87697c558be1',
  boysDesk:  'photo-1692269725827-699e04a11cdf',
  uniform:   'photo-1572847748080-bac263fae977',
  blueUni:   'photo-1569173675610-42c361a86e37',
  dance:     'photo-1653794055695-4aad1194b889',
  chariot:   'photo-1667162862361-e2dbce58db05',
  krishnaKid:'photo-1755318412136-5c8136df7197',
  flute:     'photo-1641730259879-ad98e7db7bcb',
  rangoli:   'photo-1605302977140-6572a4421aef',
  diyas:     'photo-1635192592106-77a5aacbe1a3',
  yoga:      'photo-1769095214748-6275b6998455',
  science:   'photo-1633828763399-e29f1cd3f4c1',
  running:   'photo-1451481454041-104482d8e284',
  football:  'photo-1502086223501-7ea6ecd79368'
};
const NAME = 'Panchajanya School', SUB = 'Nadergul, Hyderabad';
const PLACE = 'Nadergul, Hyderabad, Telangana';
const LICENCE = 'L.Dis.No. 180 / A2 / 2025';
const EMAIL = 'admin@panchajanyaschool.in';
const MAIL = `<a href="mailto:${EMAIL}">${EMAIL.replace('@','@<wbr>')}</a>`;
const ICON = {
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 7.1 7.1l1.4-2.3L21 15.5V19a2 2 0 0 1-2 2C10.2 21 3 13.8 3 5a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/></svg>'
};
const addressLine = () => `<span class="ci">${ICON.pin}<a href="${MAP_URL}" target="_blank" rel="noopener" title="Open in Google Maps">${CONTACT.street},<br>${PLACE} ${CONTACT.pin}</a></span>`;
const contactLines = () => `<span class="ci">${ICON.phone}<span><a href="tel:+918858898849">+91 88588 98849</a><br><a href="tel:+918858878829">+91 88588 78829</a></span></span><span class="ci">${ICON.mail}${MAIL}</span>`;
const MAP_URL = 'https://www.google.com/maps/place/Panchajanya+The+School+Of+Excellence/@17.2865854,78.5369697,17z/data=!3m1!4b1!4m6!3m5!1s0x3a3be50cb79605bf:0x1e45a8fb4230cb77!8m2!3d17.2865854!4d78.5369697!16s%2Fg%2F11w1nv_cfl';
const MAP_EMBED = 'https://www.google.com/maps?q=17.2865854,78.5369697&z=16&output=embed';
const SLIDES = [
  { tag:'Welcome', title:'Modern learning, rooted in timeless values', text:'A full academic curriculum taught alongside the wisdom of the Vedas and the Bhagavad Gita.', img:P.group, short:'Welcome' },
  { tag:'Academics', title:'Curious minds, strong foundations', text:'Languages, mathematics, science and computers in attentive, well-equipped classrooms.', img:P.classroom, short:'Academics' },
  { tag:'Vedic studies', title:'The Gita, shlokas and Sanskrit every day', text:'Children learn verses, scripture stories and kirtan as part of the school timetable.', img:P.chariot, short:'Vedic studies' },
  { tag:'Culture', title:'Festivals we live, not just learn', text:'Janmashtami, Diwali, Sankranti and Annual Day, celebrated together as one family.', img:P.dance, short:'Festivals' },
  { tag:'Beyond class', title:'Yoga, sports and the arts', text:'Every child finds a place to grow strong, confident and joyful.', img:P.football, short:'Sports & arts' }
];
const BANNER_SET = SERVER.banners.length
  ? SERVER.banners.map((b) => ({ src: esc(b.src), label: esc(b.title || 'Panchajanya School') }))
  : [...ASSETS.posters, ...ASSETS.banners];
const POSTERS = BANNER_SET.length > 0;
const SLIDE_SET = POSTERS ? ASSETS.banners.map((b) => ({ tag: b.label, title: b.label, text: '', short: b.label, img: b.src })) : SLIDES;
const BUILDING = ASSETS.building || P.blueUni;
const BUILDING2 = ASSETS.building2 || '';
const ABOUT = [
  `${NAME} in Nadergul, Hyderabad, brings a complete modern curriculum together with the values of the Vedic tradition. Children study mathematics, science, languages and the arts, and they also learn shlokas, stories from the Bhagavad Gita and the joy of seva.`,
  `Our name comes from Panchajanya, the conch of Sri Krishna, whose call opened a righteous endeavour. We want every child here to find that same clear voice and courage.`
];
const MISSION = 'To nurture every child’s intellect, character and spirit by combining a rigorous academic curriculum with the values and practices of the Vedic tradition, so they grow into capable, compassionate and confident individuals.';
const VISION = 'A generation of young people who excel in the world while staying rooted in dharma: thinking clearly, acting kindly and serving society with a spirit of devotion.';
const SV = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const PIC = {
  academic: SV('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3.5 2.2 8.5 2.2 12 0v-5"/><path d="M22 9v6"/>'),
  vedic: SV('<path d="M3 13h18c-1 4.2-4.6 6.5-9 6.5S4 17.2 3 13z"/><path d="M12 10.5c-1.8-1.6-1.8-3.8 0-6.5 1.8 2.7 1.8 4.9 0 6.5z"/><path d="M8.5 21.5h7"/>'),
  krishna: SV('<path d="M12 22V11.5"/><ellipse cx="12" cy="8" rx="4.5" ry="6"/><ellipse cx="12" cy="8.6" rx="2" ry="2.7"/><path d="M12 13.5l-3.5 2M12 16.5l-3 2M12 13.5l3.5 2M12 16.5l3 2"/>'),
  whole: SV('<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6"/><path d="M4.5 10.5L12 12l7.5-1.5"/><path d="M7.5 20.5L12 13l4.5 7.5"/>'),
  mission: SV('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'),
  vision: SV('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')
};
const PILLARS = [
  { ic:'academic', t:'Academic excellence', d:'A well-rounded curriculum with strong foundations in every subject.' },
  { ic:'vedic', t:'Vedic wisdom', d:'Sanskrit, shlokas and the Bhagavad Gita woven into the school day.' },
  { ic:'krishna', t:'Krishna consciousness', d:'Kirtan, festivals and seva that build gratitude and compassion.' },
  { ic:'whole', t:'Whole-child growth', d:'Yoga, sports, music and art for a healthy body and mind.' }
];
// Sample albums shown only until the school creates its own on the team site.
const STOCK_ALBUMS = [
  { title: 'Festivals and celebrations', photos: [[P.krishnaKid, 'Janmashtami'], [P.rangoli, 'Diwali rangoli'], [P.diyas, 'Festival of lamps']] },
  { title: 'Learning in class', photos: [[P.girlsDesk, 'Classroom learning'], [P.science, 'Science lab'], [P.boysDesk, 'Study time']] },
  { title: 'Sports and yoga', photos: [[P.yoga, 'Yoga and meditation'], [P.running, 'Sports day'], [P.football, 'Games period']] },
  { title: 'Life at school', photos: [[P.uniform, 'Friends at school'], [P.classroom, 'Morning class'], [P.group, 'Our students']] }
];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = (ymd) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || ''); return m ? `${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}` : ''; };
const ALBUMS = SERVER.albums.length
  ? SERVER.albums.map((a) => {
      const items = (a.items || []).map((it) => ({
        kind: it.kind === 'video' ? 'video' : 'image', id: it.id, full: esc(it.src), thumb: esc(it.thumb || it.src),
        w: +it.w || 0, h: +it.h || 0, label: esc(it.title || ''),
      }));
      const cover = items.find((it) => it.kind === 'image' && it.id === a.cover) || items.find((it) => it.kind === 'image') || items[0];
      return { title: esc(a.title), date: fmtDate(a.date), description: esc(a.description || ''), items, cover };
    })
  : STOCK_ALBUMS.map((a) => {
      const items = a.photos.map(([id, label]) => ({ kind: 'image', full: U(id, 1800), thumb: U(id, 700), w: 0, h: 0, label }));
      return { title: a.title, date: '', description: '', items, cover: items[0] };
    });
const countLabel = (a) => {
  const v = a.items.filter((i) => i.kind === 'video').length, ph = a.items.length - v;
  return [ph ? `${ph} photo${ph === 1 ? '' : 's'}` : '', v ? `${v} video${v === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · ');
};
// The home page shows the 8 newest albums as covers; "View all albums" opens the rest.
const HOME_ALBUMS = 8;
const GALLERY = ALBUMS.slice(0, HOME_ALBUMS).map((a, ai) => ({
  kind: a.cover.kind, img: a.cover.thumb, full: a.cover.full, label: a.title, ai,
  cat: a.date || countLabel(a), meta: [countLabel(a), a.date].filter(Boolean).join(' · '),
}));
const GAL_CATS = [];
const RECOG = 'Recognised by the Govt. of Telangana';
const SOCIAL = [
  { name:'Instagram', url:'https://www.instagram.com/panchajanyatheschool', icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>' },
  { name:'Facebook', url:'https://www.facebook.com/pachajanyatheschool', icon:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.8l.5-3.3h-3.3V8.6c0-.9.4-1.8 1.9-1.8h1.5V4c-.9-.1-1.8-.2-2.7-.2-2.8 0-4.6 1.7-4.6 4.7v2.2H6.6V14h3v8z"/></svg>' },
  { name:'X', url:'https://x.com/ptse_26', icon:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>' },
  { name:'YouTube', url:'https://www.youtube.com/@panchajanyatheschool', icon:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>' }
];
const STAFF = {
  // Directors: the first is the main (Managing) Director, shown larger; the others follow in this order.
  directors: [
    { name:'[MANAGING DIRECTOR NAME]', qual:'[QUALIFICATION]', role:'Managing Director', photo:'' },
    { name:'[DIRECTOR NAME]', qual:'[QUALIFICATION]', role:'Director', photo:'' },
    { name:'[DIRECTOR NAME]', qual:'[QUALIFICATION]', role:'Director', photo:'' },
    { name:'[DIRECTOR NAME]', qual:'[QUALIFICATION]', role:'Director', photo:'' }
  ],
  principal: { name:'[PRINCIPAL NAME]', qual:'[QUALIFICATION, e.g. M.A., M.Ed.]', role:'Principal', photo:'' },
  teachers: [
    { name:'[TEACHER NAME]', qual:'[QUALIFICATION]', role:'Mathematics Teacher', photo:'' },
    { name:'[TEACHER NAME]', qual:'[QUALIFICATION]', role:'Science Teacher', photo:'' },
    { name:'[TEACHER NAME]', qual:'[QUALIFICATION]', role:'English Teacher', photo:'' },
    { name:'[TEACHER NAME]', qual:'[QUALIFICATION]', role:'Telugu Teacher', photo:'' },
    { name:'[TEACHER NAME]', qual:'[QUALIFICATION]', role:'Hindi Teacher', photo:'' },
    { name:'[TEACHER NAME]', qual:'[QUALIFICATION]', role:'Social Studies Teacher', photo:'' },
    { name:'[TEACHER NAME]', qual:'[QUALIFICATION]', role:'Sanskrit & Value Education Teacher', photo:'' },
    { name:'[TEACHER NAME]', qual:'[QUALIFICATION]', role:'Computer Teacher', photo:'' }
  ]
};
const CONTACT = { street:'H.No: 10-106/6/50/1, Plot No: 01, Vijaya Laxmi Nagar', pin:'501510', phone:'<a href="tel:+918858898849">+91 88588 98849</a><br><a href="tel:+918858878829">+91 88588 78829</a>', phoneInline:'<a href="tel:+918858898849">+91 88588 98849</a> &nbsp;·&nbsp; <a href="tel:+918858878829">+91 88588 78829</a>', year:'2026–27' };

/* ---------------- Helpers ---------------- */
const SRC = (id, w) => /^(https?:|data:|blob:|\.|\/)|\.(jpe?g|png|webp|gif|svg|avif)$/i.test(id) ? id : U(id, w);
const img = (id, alt, w) => `<img src="${SRC(id, w)}" alt="${alt}" loading="lazy" data-fb>`;
// A gallery tile: a photo, or a muted video that shows its first frame with a play badge.
const playBadge = '<span class="vbadge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span>';
const media = (g, w) => g.kind === 'video'
  ? `<video src="${g.full}#t=0.5" muted playsinline preload="metadata" aria-label="${g.label || 'Video'}"></video>${playBadge}`
  : img(g.img, g.label || 'Panchajanya School gallery photo', w);
// Mosaic galleries (Themes 3 and 5, 4 columns): one large tile when there are enough photos, then
// as many wide tiles as needed so the last row is always full, whatever the number of items.
function mosaic(n){
  const plan = Array(n).fill('');
  if (n < 3) return plan;
  let cells = n;
  if (n >= 5) { plan[0] = 'big'; cells += 3; }
  let wides = (4 - (cells % 4)) % 4;
  for (let i = n - 1; i >= 1 && wides > 0; i--) { if (!plan[i]) { plan[i] = 'wide'; wides--; } }
  return plan;
}
const capt = (g) => g.label ? `<figcaption>${g.label}${g.meta ? `<small>${g.meta}</small>` : ''}</figcaption>` : '';
const whole = (id, alt, cls, style) => `<div class="ph whole ${cls || ''}"${style ? ` style="${style}"` : ''}>${img(id, alt)}</div>`;
// About: the front of the school with the side view beside it. Column widths match the two photos'
// shapes, so both show whole (never cropped) at the same height.
const campus = (cls, style) => BUILDING2
  ? `<div class="campus ${cls || ''}"${style ? ` style="${style}"` : ''}>${whole(BUILDING, 'Panchajanya School building, front view')}${whole(BUILDING2, 'Panchajanya School building, side view with the school name board')}</div>`
  : whole(BUILDING, 'Panchajanya school building', cls, style);
const ph = (id, alt, cls, w) => `<div class="ph ${cls || ''}">${img(id, alt, w)}</div>`;
const conch = (c, s) => `<svg width="${s||30}" height="${s||30}" viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 33c2-12 11-22 23-22 6 0 10 4 10 9 0 4.5-3.5 8-8 8-3.5 0-6-2.5-6-5.5 0-2.5 2-4.5 4.5-4.5"/><path d="M8 33l-3 8 9-3c7 4 18 3 24-4"/><path d="M14 30c3 2 7 3 11 2"/></svg>`;
const chevL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
const chevR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const navLinks = (extra) => `<a href="#about">About Us</a><a href="#mission">Mission &amp; Vision</a><a href="#gallery">Gallery</a><a href="#staff">Our Staff</a><a href="#contact">Contact</a>${extra || ''}`;
const year = new Date().getFullYear();
const mark = (fallback) => ASSETS.logo ? `<span class="logo-img">${ASSETS.logo.trim().startsWith('<svg') ? ASSETS.logo : `<img src="${ASSETS.logo}" alt="${NAME} logo">`}</span>` : fallback;
const seal = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M9.5 9l1.8 1.8L15 7.2"/><path d="M8.5 14.2L7 22l5-2.5 5 2.5-1.5-7.8"/></svg>';
const rl = (style) => `<span class="rl"${style ? ` style="${style}"` : ''}>${RECOG} (${LICENCE})</span>`;
const recog = (style) => `<span class="recog"${style ? ` style="${style}"` : ''}>${seal}${RECOG}</span>`;
const social = (cls) => `<div class="social ${cls || ''}">${SOCIAL.map(x => `<a href="${x.url}" target="_blank" rel="noopener" aria-label="${NAME} on ${x.name}" title="${x.name}">${x.icon}</a>`).join('')}</div>`;
const person = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>';
const avatar = (m) => `<div class="av">${m.photo ? `<img src="${m.photo}" alt="${m.name}">` : person}</div>`;
function posterHero(){
  return `<section class="pbanner" data-cscope aria-label="Highlights"><div class="wrap">
    <div class="pframe" data-carousel data-mode="slide">
      <div class="track">${BANNER_SET.map(b => `<div class="slide"><img src="${b.src}" alt="${b.label}"></div>`).join('')}</div>
    </div>
    <div class="pctrl"><button class="arrow" data-prev aria-label="Previous banner">${chevL}</button><div class="dots" data-dots></div><button class="arrow" data-next aria-label="Next banner">${chevR}</button></div>
  </div></section>`;
}
const tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function posterSection(){
  if (!ASSETS.posters || !ASSETS.posters.length) return '';
  const pts = ['Top-class comprehensive academic learning', 'Moral and spiritual education (Ramayanam, Bhagavad Gita)', 'Art, dance, music, yoga, fitness and self-defence', 'Interactive and experiential learning', 'Transport available'];
  return `<section class="admit"><div class="wrap agrid">
    <div class="atext">
      <span class="kick">Admissions ${CONTACT.year}</span>
      <h2>Admissions are open</h2>
      <p>Give your child a bright beginning at ${NAME}. Real education unites knowledge and character.</p>
      <ul>${pts.map(t => `<li>${tick}<span>${t}</span></li>`).join('')}</ul>
      <div class="facts"><a class="fbtn alt" href="#enquire">Enquire now</a><a class="fbtn" href="tel:+918858878829">${ICON.phone}Call 88588 78829</a></div>
    </div>
    <div class="aposters">${ASSETS.posters.map(p => `<img src="${p.src}" alt="${p.label}">`).join('')}</div>
  </div></section>`;
}
const footBrand = (c) => `<div class="fbrand">${ASSETS.logo ? `<span class="flogo">${mark('')}</span>` : ''}<div><span class="fname" style="color:${c}">${NAME}</span><span class="fsub">${SUB}</span></div></div><p class="frecog">${seal}<span>${RECOG}<br>(${LICENCE})</span></p>`;
function albumPage(ai){
  const a = ALBUMS[ai];
  if (!a) return staffPage();
  const tiles = a.items.map((it, i) => {
    const size = it.w && it.h ? ` width="${it.w}" height="${it.h}"` : '';
    const inner = it.kind === 'video'
      ? `<video src="${it.full}#t=0.5" muted playsinline preload="metadata"></video>${playBadge}`
      : `<img src="${it.thumb}" alt="${it.label || a.title}" loading="lazy"${size} data-fb>`;
    return `<button class="aitem" type="button" data-ai="${i}" aria-label="Open ${it.kind === 'video' ? 'video' : 'photo'} ${i + 1} of ${a.items.length}">${inner}</button>`;
  }).join('');
  const others = ALBUMS.map((o, oi) => ({ o, oi })).filter((x) => x.oi !== ai).slice(0, 4);
  return `<section class="staffpage albumpage" id="album-top">
    <div class="shead"><div class="wrap">
      <a class="back" href="#gallery">← Back to gallery</a>
      <span class="kick">Gallery</span>
      <h1>${a.title}</h1>
      <p>${[a.date, countLabel(a)].filter(Boolean).join(' · ')}${a.description ? `<br>${a.description}` : ''}</p>
    </div></div>
    <div class="wrap sbody">
      <div class="amason">${tiles}</div>
      ${others.length ? `<h2>More albums</h2><div class="acards">${others.map(({ o, oi }) => albumCard(o, oi)).join('')}</div>` : ''}
      ${ALBUMS.length > 5 ? `<p class="allalb"><a class="fbtn" href="#albums">View all ${ALBUMS.length} albums</a></p>` : ''}
    </div>
  </section>`;
}
function albumCard(a, ai){
  const c = a.cover;
  const pic = c.kind === 'video' ? `<video src="${c.full}#t=0.5" muted playsinline preload="metadata"></video>${playBadge}` : `<img src="${c.thumb}" alt="" loading="lazy" data-fb>`;
  return `<a class="acard" href="#album-${ai}"><span class="acover">${pic}</span><span class="atitle">${a.title}</span><span class="ameta">${[countLabel(a), a.date].filter(Boolean).join(' · ')}</span></a>`;
}
function albumsPage(){
  return `<section class="staffpage albumpage" id="albums-top">
    <div class="shead"><div class="wrap">
      <a class="back" href="#gallery">← Back to home</a>
      <span class="kick">Gallery</span>
      <h1>All albums</h1>
      <p>${ALBUMS.length} albums of school events, newest first. Open an album to see every photo and video.</p>
    </div></div>
    <div class="wrap sbody"><div class="acards">${ALBUMS.map((a, ai) => albumCard(a, ai)).join('')}</div></div>
  </section>`;
}
const VIDEOS = SERVER.videos.filter((v) => /^[A-Za-z0-9_-]{11}$/.test(v.id)).slice(0, 5)
  .map((v) => ({ id: v.id, title: esc(v.title || 'Video'), date: fmtDate(v.published) }));
const YT_CHANNEL = 'https://www.youtube.com/@panchajanyatheschool';
const ytThumb = (id, big) => `https://i.ytimg.com/vi/${id}/${big ? 'hqdefault' : 'mqdefault'}.jpg`;
function videosSection(){
  if (!VIDEOS.length && SERVER.ytPlaylist) {
    // Static preview: YouTube's own playlist player with the channel's latest uploads.
    return `<section class="videos" id="videos"><div class="wrap">
    <div class="vhead">
      <div><span class="kick">Videos</span><h2>Watch life at ${NAME}</h2></div>
      <a class="fbtn alt" href="${YT_CHANNEL}" target="_blank" rel="noopener">${ICON.youtube}Visit our YouTube channel</a>
    </div>
    <div class="vplayer vplaylist"><iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=${SERVER.ytPlaylist}&rel=0" title="Latest videos from ${NAME}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
  </div></section>`;
  }
  if (!VIDEOS.length) return '';
  const [first, ...rest] = VIDEOS;
  return `<section class="videos" id="videos"><div class="wrap">
    <div class="vhead">
      <div><span class="kick">Videos</span><h2>Watch life at ${NAME}</h2></div>
      <a class="fbtn alt" href="${YT_CHANNEL}" target="_blank" rel="noopener">${ICON.youtube}Visit our YouTube channel</a>
    </div>
    <div class="vgrid">
      <div class="vmain">
        <div class="vplayer" data-player data-id="${first.id}">
          <button class="vposter" type="button" aria-label="Play ${first.title}"><img src="${ytThumb(first.id, true)}" alt="" data-fb>${playBadge}</button>
        </div>
        <p class="vtitle" data-vtitle>${first.title}</p>
      </div>
      <ul class="vlist">${VIDEOS.map((v, i) => `<li><button type="button" class="vitem" data-vid="${v.id}" aria-pressed="${i === 0}"><span class="vthumb"><img src="${ytThumb(v.id)}" alt="" loading="lazy" data-fb>${playBadge}</span><span class="vtext"><span class="vt">${v.title}</span>${v.date ? `<span class="vd">${v.date}</span>` : ''}</span></button></li>`).join('')}</ul>
    </div>
  </div></section>`;
}
/* ---------------- Message from the Principal (edited on the team site) ---------------- */
const PRINCIPAL = SERVER.principal ? (() => {
  const p = SERVER.principal;
  const paras = String(p.body).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean).map((x) => esc(x).replace(/\n/g, '<br>'));
  const photo = /^(https?:\/\/|uploads\/|assets\/)/.test(p.photo || '') ? esc(p.photo) : 'assets/images/principal.jpg';
  return { name: esc(p.name || ''), qual: esc(p.qual || ''), heading: esc(p.heading || 'Message from the Principal'), paras, photo };
})() : null;
const prSign = (p) => `<p class="prsign">${p.name ? `<b>${p.name}</b>` : ''}<span>Principal${p.qual ? `, ${p.qual}` : ''}</span><span>${NAME}</span></p>`;
const prPhoto = (p) => `<figure class="prphoto"><img src="${p.photo}" alt="${p.name || 'The Principal'} of ${NAME}" loading="lazy"></figure>`;
function principalSection(){
  const p = PRINCIPAL;
  if (!p) return '';
  const more = p.paras.length > 2;
  return `<section class="prmsg" id="principal"><div class="wrap prgrid">
    ${prPhoto(p)}
    <div class="prtext">
      <span class="kick">Message from the Principal</span>
      <h2>${p.heading}</h2>
      ${p.paras.slice(0, 2).map((x) => `<p>${x}</p>`).join('')}
      ${more ? `<a class="prmore" href="#principal-message">Read the full message ${ICON.arrow || '→'}</a>` : prSign(p)}
    </div>
  </div></section>`;
}
function principalPage(){
  const p = PRINCIPAL;
  if (!p) return staffPage();
  return `<main class="prpage">
    <div class="wrap"><a class="prback" href="#principal">← Back to home</a></div>
    <div class="wrap prgrid prfull">
      ${prPhoto(p)}
      <div class="prtext">
        <span class="kick">Message from the Principal</span>
        <h1>${p.heading}</h1>
        ${p.paras.map((x) => `<p>${x}</p>`).join('')}
        <p class="prregards">With regards,</p>
        ${prSign(p)}
      </div>
    </div>
  </main>`;
}
/* ---------------- Testimonials (added from the team site; hidden when there are none) ---------------- */
const TESTIMONIALS = SERVER.testimonials.filter((t) => t && t.text && t.name)
  .map((t) => ({ name: esc(t.name), about: esc(t.about || ''), text: esc(t.text).replace(/\n+/g, '<br><br>') }));
const initials = (n) => n.replace(/&[a-z#0-9]+;/gi, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const QUOTE = '<svg class="tq" viewBox="0 0 48 36" aria-hidden="true" fill="currentColor"><path d="M0 36V21.6C0 9.4 6.3 2.2 18.9 0l2.2 5.4C14.4 7.6 11 11.4 10.8 16.2H19.8V36zm26.2 0V21.6C26.2 9.4 32.5 2.2 45.1 0l2.2 5.4c-6.7 2.2-10.1 6-10.3 10.8H46V36z"/></svg>';
function testimonialsSection(){
  if (!TESTIMONIALS.length) return '';
  const many = TESTIMONIALS.length > 3;
  return `<section class="testis" id="testimonials"><div class="wrap">
    <div class="vhead">
      <div><span class="kick">Testimonials</span><h2>What parents say</h2></div>
      ${many ? `<div class="tnav"><button class="arrow" type="button" data-tnav="-1" aria-label="Previous testimonials">${chevL}</button><button class="arrow" type="button" data-tnav="1" aria-label="Next testimonials">${chevR}</button></div>` : ''}
    </div>
    <div class="ttrack${many ? '' : ' few'}" id="ttrack" tabindex="0" aria-label="Parent testimonials">${TESTIMONIALS.map((t) => `<figure class="tcard">${QUOTE}<blockquote>${t.text}</blockquote><figcaption><span class="tav" aria-hidden="true">${initials(t.name)}</span><span><b>${t.name}</b>${t.about ? `<small>${t.about}</small>` : ''}</span></figcaption></figure>`).join('')}</div>
  </div></section>`;
}
// Clicking loads YouTube's privacy-enhanced player only then (faster page, no YouTube cookies before play).
function playVideo(id, autoplay){
  const box = document.querySelector('[data-player]');
  if (!box) return;
  const v = VIDEOS.find((x) => x.id === id) || VIDEOS[0];
  box.dataset.id = v.id;
  box.innerHTML = autoplay
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    : `<button class="vposter" type="button" aria-label="Play ${v.title}"><img src="${ytThumb(v.id, true)}" alt="" data-fb>${playBadge}</button>`;
  const t = document.querySelector('[data-vtitle]');
  if (t) t.innerHTML = v.title;
  document.querySelectorAll('[data-vid]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.vid === v.id)));
}
function findUs(){
  return `<section class="findus" id="visit"><div class="wrap fgrid">
    <div>
      <span class="kick">Visit us</span>
      <h2>Find our campus</h2>
      <div class="clist">${addressLine()}${contactLines()}</div>
      <div class="facts"><a class="fbtn" href="${MAP_URL}" target="_blank" rel="noopener">Open in Google Maps</a><a class="fbtn alt" href="#enquire">Enquire now</a></div>
    </div>
    <div class="mapbox"><iframe title="Map showing ${NAME} in Nadergul" src="${MAP_EMBED}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"></iframe><a class="mapopen" href="${MAP_URL}" target="_blank" rel="noopener" aria-label="Open ${NAME} location in Google Maps"><span>${ICON.pin}Open in Google Maps</span></a></div>
  </div></section>`;
}
function staffPage(){
  const p = STAFF.principal;
  const [md, ...dirs] = STAFF.directors;
  const lead = (x) => `<div class="principal">${avatar(x)}<div><div class="role">${x.role}</div><div class="nm">${x.name}</div><div class="q">${x.qual}</div></div></div>`;
  const card = (x) => `<div class="card">${avatar(x)}<div class="nm">${x.name}</div><div class="role">${x.role}</div><div class="q">${x.qual}</div></div>`;
  return `<section class="staffpage" id="staff-top">
    <div class="shead"><div class="wrap">
      <a class="back" href="#home">← Back to home</a>
      <span class="kick">Our Staff</span>
      <h1>Meet our directors, principal and teachers</h1>
      <p>The dedicated people who lead our school and guide our students in their studies and in their values every day.</p>
    </div></div>
    <div class="wrap sbody">
      <h2 class="first">Our Directors</h2>
      ${md ? lead(md) : ''}
      ${dirs.length ? `<div class="sgrid dirs">${dirs.map(card).join('')}</div>` : ''}
      <h2>Our Principal</h2>
      ${lead(p)}
      <h2>Our Teachers</h2>
      <div class="sgrid">${STAFF.teachers.map(card).join('')}</div>
    </div>
  </section>`;
}

/* ---------------- T1 Saffron & Peacock ---------------- */
function t1(){
  const tones = [['#FFF6EC','#B84A0A'],['#E8F4F3','#0A6670'],['#FCEAF2','#A3195B'],['#EAF5E6','#2E7D32']];
  return `<div class="t1">
  <header><div class="wrap">
    <a class="brand" href="#"><span class="mark">${mark(conch('#C2540A'))}</span><span><b>${NAME}</b><small>${SUB}</small>${rl()}</span></a>
    <nav aria-label="Main">${navLinks('<a class="btn" href="#enquire">Admissions Open</a>')}</nav>
  </div></header>
  <!--MAIN-->
  <!--HERO--><section class="hero" data-carousel data-mode="slide" aria-label="Highlights">
    <div class="track">${SLIDE_SET.map(s => `
      <div class="slide"><div class="bg">${img(s.img, s.title)}</div>
        <div class="cap"><div class="wrap"><div class="card"><span class="tag">${s.tag}</span><h2>${s.title}</h2><p>${s.text}</p></div></div></div>
      </div>`).join('')}</div>
    <div class="ctrl"><button class="arrow" data-prev aria-label="Previous slide">${chevL}</button><button class="arrow" data-next aria-label="Next slide">${chevR}</button></div>
    <div class="dots" data-dots></div>
  </section><!--/HERO-->
  <section id="about" class="pad"><div class="wrap about">
    ${campus()}
    <div><span class="eyebrow">About us</span><h2 class="big">Excellence in learning, devotion in living</h2>
      ${ABOUT.map(p => `<p>${p}</p>`).join('')}
      <div class="tiles">${PILLARS.map((p,i) => `<div style="background:${tones[i][0]}"><span class="pic" style="color:${tones[i][1]}">${PIC[p.ic]}</span><b style="color:${tones[i][1]}">${p.t}</b>${p.d}</div>`).join('')}</div>
    </div>
  </div></section>
  <section id="mission" class="pad mv"><div class="wrap">
    <div style="text-align:center"><span class="eyebrow">What guides us</span><h2 class="big">Our Mission &amp; Vision</h2></div>
    <div class="grid">
      <div class="c"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#C2540A" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg><h3>Our Mission</h3><p>${MISSION}</p></div>
      <div class="c"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#0A6670" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><h3>Our Vision</h3><p>${VISION}</p></div>
    </div>
  </div></section>
  <section id="gallery" class="pad"><div class="wrap">
    <span class="eyebrow">Gallery</span><h2 class="big" style="margin-bottom:0">Life at ${NAME}</h2>
    <div class="gal">${GALLERY.map((g, gi) => `<figure class="ph" data-gi="${gi}">${media(g, 800)}${capt(g)}</figure>`).join('')}</div>
  </div></section>
  ${findUs()}
  <!--/MAIN-->
  <footer id="contact"><div class="wrap">
    <div class="grid">
      <div>${footBrand('#fff')}<span class="follow">Follow us</span>${social()}</div>
      <div><strong>Visit us</strong>${addressLine()}</div>
      <div><strong>Contact us</strong>${contactLines()}</div>
      <div><strong>Admissions ${CONTACT.year}</strong><a class="btn" style="background:#F59A3E;color:#1E2A2B !important;margin-top:8px" href="#enquire">Enquire now</a></div>
    </div>
    <div class="legal">© ${year} ${NAME}. All rights reserved.</div>
  </div></footer>
</div>`;
}

/* ---------------- T2 Lotus Bright ---------------- */
function t2(){
  const chips = [['#FFF4CC','#7A5000'],['#FDE2EC','#A0124B'],['#DDEBFB','#0D47A1'],['#DFF3E4','#1B6B33']];
  const lotus = '<svg width="34" height="30" viewBox="0 0 120 100" fill="#fff" aria-hidden="true"><path d="M60 12C76 38 76 64 60 90C44 64 44 38 60 12Z"/><path d="M60 90C38 82 26 60 28 36C44 46 56 66 60 90Z" opacity=".85"/><path d="M60 90C82 82 94 60 92 36C76 46 64 66 60 90Z" opacity=".85"/></svg>';
  return `<div class="t2">
  <header><div class="wrap">
    <a class="brand" href="#"><span class="mark">${mark(lotus)}</span><span><b>${NAME}</b><small>${SUB}</small>${rl()}</span></a>
    <nav aria-label="Main"><a href="#about">About</a><a href="#mission">Mission</a><a href="#mission">Vision</a><a href="#gallery">Gallery</a><a href="#staff">Our Staff</a><a href="#contact">Contact</a><a class="btn" style="margin-left:6px" href="#enquire">Apply now</a></nav>
  </div></header>
  <!--MAIN-->
  <!--HERO--><section class="hero" data-carousel data-mode="fade" aria-label="Highlights">
    ${SLIDE_SET.map(s => `<div class="slide"><div class="txt"><span class="pill">${s.tag}</span><h2>${s.title}</h2><p>${s.text}</p><a class="btn dark" style="align-self:flex-start" href="#about">Know more</a></div>${ph(s.img, s.title, 'pic')}</div>`).join('')}
    <div class="ctrl"><button class="arrow" data-prev aria-label="Previous slide">${chevL}</button><button class="arrow" data-next aria-label="Next slide">${chevR}</button><span class="counter" data-counter></span></div>
  </section><!--/HERO-->
  <div class="wrap"><div class="chips">${PILLARS.map((p,i) => `<div style="background:${chips[i][0]}"><span class="pic" style="color:${chips[i][1]}">${PIC[p.ic]}</span><b style="color:${chips[i][1]}">${p.t}</b>${p.d}</div>`).join('')}</div></div>
  <section id="about" class="sec"><div class="wrap about">
    <div><span class="kicker">About Us</span><h2 class="big">A happy school where heart and mind grow together</h2>${ABOUT.map(p => `<p>${p}</p>`).join('')}</div>
    <div class="pics one">${campus()}</div>
  </div></section>
  <section id="mission" style="padding-bottom:96px"><div class="wrap mv">
    <div><span class="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#C2185B" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg></span><h3>Our Mission</h3><p>${MISSION}</p></div>
    <div><span class="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#1565C0" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></span><h3>Our Vision</h3><p>${VISION}</p></div>
  </div></section>
  <section id="gallery" class="sec galsec"><div class="wrap">
    <div class="galhead"><div><span class="kicker">Gallery</span><h2 class="big" style="margin-bottom:0">Moments from our campus</h2></div>
      </div>
    <div class="gal">${GALLERY.map((g, gi) => `<figure class="ph" data-gi="${gi}" data-cat="${g.cat}">${media(g, 800)}<span class="cat">${g.cat}</span>${capt(g)}</figure>`).join('')}</div>
  </div></section>
  ${findUs()}
  <!--/MAIN-->
  <footer id="contact"><div class="wrap">
    <div class="band"><div><b>Admissions open for ${CONTACT.year}</b><span style="font-weight:700">Come and see our campus in Nadergul, Hyderabad.</span></div><a class="btn dark" href="#enquire">Book a campus visit</a></div>
    <div class="grid">
      <div>${footBrand('#1A0FA8')}<span class="follow">Follow us</span><div style="color:#C2185B">${social()}</div></div>
      <div><strong>Address</strong>${addressLine()}</div>
      <div><strong>Contact us</strong>${contactLines()}</div>
    </div>
    <div class="legal">© ${year} ${NAME}. All rights reserved.</div>
  </div></footer>
</div>`;
}

/* ---------------- T3 Heritage Academy ---------------- */
function t3(){
  const crest = `<svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true"><circle cx="30" cy="30" r="27" stroke="#1F4E9A" stroke-width="2.5"/><circle cx="30" cy="30" r="21" stroke="#C9962B" stroke-width="1.5"/><g transform="translate(9 8) scale(.88)" fill="none" stroke="#1F4E9A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${conch('#1F4E9A', 48).replace(/<\/?svg[^>]*>/g,'')}</g></svg>`;
  const plan3 = mosaic(GALLERY.length);
  const gal = GALLERY.map((g,i) => `<figure class="ph ${plan3[i]}" data-gi="${i}">${media(g, 800)}${capt(g)}</figure>`).join('');
  return `<div class="t3">
  <header><div class="wrap">${ASSETS.logo ? `<span style="width:76px;height:76px;display:block">${mark('')}</span>` : crest}<b>${NAME}</b><small>${SUB}</small>${rl('color:#1F4E9A;font-size:14px')}
    <nav aria-label="Main"><a href="#">Home</a><a href="#about">About Us</a><a href="#mission">Mission</a><a href="#mission">Vision</a><a href="#gallery">Gallery</a><a href="#staff">Our Staff</a><a href="#contact">Contact</a><a class="red" href="#enquire">Admissions</a></nav>
  </div></header>
  <!--MAIN-->
  <!--HERO--><section aria-label="Highlights">
    <div class="hero" data-carousel data-mode="slide" id="t3hero">
      <div class="track">${SLIDE_SET.map(s => `<div class="slide"><div class="bg">${img(s.img, s.title)}</div><div class="cap"><div class="wrap"><div class="box"><span class="tag">${s.tag}</span><h2>${s.title}</h2><p>${s.text}</p></div></div></div></div>`).join('')}</div>
    </div>
    <div class="tabs"><div class="wrap">${SLIDE_SET.map((s,i) => `<button data-goto="${i}" data-for="t3hero">${s.short}</button>`).join('')}</div></div>
  </section><!--/HERO-->
  <section id="about" class="sec"><div class="wrap about">
    <div><span class="eyebrow">About Us</span><h2 class="big">An education for the mind, the heart and the soul</h2>${ABOUT.map(p => `<p>${p}</p>`).join('')}<a class="btn" href="#enquire" style="margin-top:8px">Visit the campus</a></div>
    <div>${campus()}<blockquote><div class="sa">विद्या ददाति विनयम्</div><p>“Knowledge gives humility.” A guiding line from the Hitopadesha.</p></blockquote></div>
  </div></section>
  <section id="mission" class="sec mv"><div class="wrap grid">
    <div><span class="mvic" style="color:#E7C26B">${PIC.mission}</span><h3>Our Mission</h3><p>${MISSION}</p></div>
    <div><span class="mvic" style="color:#E7C26B">${PIC.vision}</span><h3>Our Vision</h3><p>${VISION}</p></div>
  </div></section>
  <section class="pillars"><div class="wrap grid">${PILLARS.map(p => `<div><span class="pic" style="color:#1F4E9A">${PIC[p.ic]}</span><b>${p.t}</b><span>${p.d}</span></div>`).join('')}</div></section>
  <section id="gallery" class="sec"><div class="wrap">
    <div style="text-align:center"><span class="eyebrow">Gallery</span><h2 class="big" style="margin-bottom:0">A glimpse of school life</h2></div>
    <div class="gal">${gal}</div>
  </div></section>
  ${findUs()}
  <!--/MAIN-->
  <footer id="contact"><div class="wrap">
    <div class="grid">
      <div>${footBrand('#1A0FA8')}<span class="follow" style="color:#1F4E9A">Follow us</span><div style="color:#1F4E9A">${social()}</div></div>
      <div><strong>Address</strong>${addressLine()}</div>
      <div><strong>Contact us</strong>${contactLines()}</div>
      <div><strong>Admissions ${CONTACT.year}</strong><a class="btn red" style="margin-top:8px" href="#enquire">Enquire now</a></div>
    </div>
    <div class="legal">© ${year} ${NAME}. All rights reserved.</div>
  </div></footer>
</div>`;
}

/* ---------------- T4 Tulsi Garden ---------------- */
function t4(){
  const leaf = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><path d="M5 19L13 11"/></svg>';
  const featIc = ['academic','vedic','krishna','whole'];
  const feat = [[P.classroom,'Academics','Small classes and strong basics in every subject.'],[P.chariot,'Vedic studies','The Bhagavad Gita, Sanskrit and shlokas, every day.'],[P.dance,'Culture & bhakti','Kirtan, dance and festivals that bring the stories alive.'],[P.yoga,'Yoga & wellbeing','Daily yoga, meditation and play for body and mind.']];
  return `<div class="t4">
  <header><div class="wrap">
    <a class="brand" href="#"><span class="mark">${mark(leaf)}</span><span><b>${NAME}</b><small>${SUB}</small>${rl()}</span></a>
    <nav aria-label="Main">${navLinks('<a class="btn" href="#enquire">Admissions</a>')}</nav>
  </div></header>
  <!--MAIN-->
  <section class="hero"><div class="wrap">
    <div>
      <div class="sa">असतो मा सद्गमय · Lead us from untruth to truth</div>
      <h1>Rooted in dharma, <em>growing</em> in excellence</h1>
      <p class="lead">A school in Nadergul, Hyderabad, where a modern academic curriculum and the teachings of Sri Krishna shape confident, kind and capable children.</p>
      <div class="acts"><a class="btn green" href="#about">Discover the school</a><a class="btn" href="#enquire">Book a visit</a></div>
    </div>
    <!--HERO--><div>
      <div class="stage" data-carousel data-mode="fade" id="t4stage" aria-label="Highlights">
        ${SLIDE_SET.map(s => `<div class="slide"><div class="bg">${img(s.img, s.title)}</div><span class="lab">${s.short}</span></div>`).join('')}
      </div>
      <div class="thumbs">${SLIDE_SET.map((s,i) => `<button data-goto="${i}" data-for="t4stage" aria-label="Show ${s.short}">${img(s.img, '', 200)}</button>`).join('')}</div>
    </div><!--/HERO-->
  </div></section>
  <section id="about" class="sec"><div class="wrap">
    <div class="intro"><span class="eyebrow">About Us</span><h2>Where learning and devotion grow side by side</h2>${ABOUT.map(p => `<p>${p}</p>`).join('')}</div>
    ${campus('', 'margin:48px auto 0;max-width:900px')}
    <div class="feat">${feat.map((f,i) => `<div><div class="t"><span class="pic" style="color:#2F6B3A;background:#EEF5EC">${PIC[featIc[i]]}</span><b>${f[1]}</b><span>${f[2]}</span></div></div>`).join('')}</div>
  </div></section>
  <section id="mission" class="sec mv"><div class="wrap grid">
    <div><span class="mvic" style="color:#F7C95C">${PIC.mission}</span><span class="lab">Our Mission</span><p>${MISSION}</p></div>
    <div><span class="mvic" style="color:#F7C95C">${PIC.vision}</span><span class="lab">Our Vision</span><p>${VISION}</p></div>
  </div></section>
  <section id="gallery" class="sec" style="padding-bottom:80px">
    <div class="wrap galhead"><div><span class="eyebrow">Gallery</span><h2 style="font-size:46px;margin:10px 0 0">Seasons at ${NAME}</h2></div>
      <div class="ctr"><button class="arrow" data-scroll="-1" aria-label="Scroll gallery left">${chevL}</button><button class="arrow" data-scroll="1" aria-label="Scroll gallery right">${chevR}</button></div></div>
    <div class="strip" id="t4strip">${GALLERY.map((g, gi) => `<figure data-gi="${gi}"><div class="ph">${media(g, 700)}</div>${capt(g)}</figure>`).join('')}</div>
  </section>
  ${findUs()}
  <!--/MAIN-->
  <footer id="contact"><div class="wrap">
    <div class="grid">
      <div>${footBrand('#1A0FA8')}<span class="follow" style="color:#2F6B3A">Follow us</span><div style="color:#2F6B3A">${social()}</div></div>
      <div><strong>Address</strong>${addressLine()}</div>
      <div><strong>Contact us</strong>${contactLines()}</div>
      <div><strong>Admissions ${CONTACT.year}</strong><a class="btn green" style="margin-top:8px" href="#enquire">Enquire now</a></div>
    </div>
    <div class="legal">© ${year} ${NAME}. All rights reserved.</div>
  </div></footer>
</div>`;
}

/* ---------------- T5 Sunrise Campus ---------------- */
function t5(){
  const plan5 = mosaic(GALLERY.length).map(c => c === 'big' ? 'w2 h2' : c === 'wide' ? 'w2' : '');
  const gal = GALLERY.map((g,i) => `<figure class="ph ${plan5[i]}" data-gi="${i}">${media(g, 900)}${capt(g)}</figure>`).join('');
  const tiles = [['#E8EEFB','#2B59C3'],['#FFF6D6','#8A6100'],['#FFF1EB','#C2410C'],['#E7F5EA','#1F7A3A']];
  return `<div class="t5">
  <header><div class="wrap">
    <a class="brand" href="#"><span class="mark">${mark(conch('#fff', 28))}</span><span><b>${NAME}</b><small>${SUB}</small>${rl()}</span></a>
    <nav aria-label="Main"><a href="#about">About</a><a href="#mission">Mission</a><a href="#mission">Vision</a><a href="#gallery">Gallery</a><a href="#staff">Our Staff</a><a href="#contact">Contact</a><a class="mob-only" href="#enquire">Admissions enquiry</a></nav>
    <a class="btn top-apply" href="#enquire">Apply for ${CONTACT.year}</a>
  </div></header>
  <!--MAIN-->
  <div class="wrap intro">
    <h1>Bright futures, <em>grounded</em> in values.</h1>
    <div><p>${NAME} in Nadergul, Hyderabad, brings together a complete academic curriculum and the timeless wisdom of the Vedas.</p><a class="btn blue" href="#about">Explore the school</a></div>
  </div>
  <!--HERO--><section class="hero" data-carousel data-mode="fade" aria-label="Highlights">
    ${SLIDE_SET.map(s => `<div class="slide"><div class="bg">${img(s.img, s.title)}</div><div class="cap"><div class="lab"><b>${s.title}</b><span>${s.text}</span></div></div></div>`).join('')}
    <div class="prog"><i data-progress></i></div>
    <div class="hud"><span class="count" data-counter></span><button class="arrow" data-prev aria-label="Previous slide">${chevL}</button><button class="arrow" data-next aria-label="Next slide">${chevR}</button></div>
  </section><!--/HERO-->
  <section id="about" class="sec"><div class="wrap">
    <span class="eyebrow">About Us</span><h2 class="big">Excellence with a soul</h2>
    <div class="bento">
      <div class="txt">${ABOUT.map(p => `<p>${p}</p>`).join('')}</div>
      ${campus('big')}
      ${PILLARS.map((p,i) => `<div class="tile" style="background:${tiles[i][0]}"><span class="pic" style="color:${tiles[i][1]}">${PIC[p.ic]}</span><b style="color:${tiles[i][1]}">${p.t}</b>${p.d}</div>`).join('')}
    </div>
  </div></section>
  <section id="mission" class="mv">
    <div><span class="mvic">${PIC.mission}</span><span class="lab">Our Mission</span><h3>Nurture every child</h3><p>${MISSION}</p></div>
    <div><span class="mvic" style="background:rgba(20,33,61,.08)">${PIC.vision}</span><span class="lab">Our Vision</span><h3>Excel, rooted in dharma</h3><p>${VISION}</p></div>
  </section>
  <section id="gallery" class="sec" style="padding-bottom:140px"><div class="wrap">
    <span class="eyebrow">Gallery</span><h2 class="big" style="margin-bottom:0">Life on campus</h2>
    <div class="gal">${gal}</div>
  </div></section>
  ${findUs()}
  <!--/MAIN-->
  <footer id="contact"><div class="wrap">
    <div class="cta"><div><b>Admissions open for ${CONTACT.year}</b>Visit us in Nadergul and meet our teachers.</div><a class="btn" href="#enquire">Book a campus tour</a></div>
    <div class="grid">
      <div>${footBrand('#fff')}<span class="follow" style="color:#fff">Follow us</span><div style="color:#fff">${social()}</div></div>
      <div><strong>Address</strong>${addressLine()}</div>
      <div><strong>Contact us</strong>${contactLines()}</div>
    </div>
    <div class="legal">© ${year} ${NAME}. All rights reserved.</div>
  </div></footer>
</div>`;
}

/* ---------------- Switcher + behaviour ---------------- */
const THEMES = [
  { id:'saffron',  name:'Theme 1', fn:t1, sw:['#C2540A','#0A6670','#A3195B'] },
  { id:'lotus',    name:'Theme 2',      fn:t2, sw:['#F5B300','#C2185B','#1565C0'] },
  { id:'heritage', name:'Theme 3',  fn:t3, sw:['#1F4E9A','#C9962B','#B3261E'] },
  { id:'tulsi',    name:'Theme 4',      fn:t4, sw:['#2F6B3A','#E8A317','#9A5B00'] },
  { id:'sunrise',  name:'Theme 5',    fn:t5, sw:['#E4572E','#2B59C3','#FFC93C'] }
];
let timers = [];

function carousel(root){
  const slides = [...root.querySelectorAll('.slide')];
  const mode = root.dataset.mode;
  const track = root.querySelector('.track');
  const scope = root.closest('[data-cscope]') || root;
  const dotsBox = scope.querySelector('[data-dots]');
  const counter = scope.querySelector('[data-counter]');
  const prog = scope.querySelector('[data-progress]');
  const ext = document.querySelectorAll(`[data-for="${root.id}"]`);
  const delay = 5000;
  let i = 0, paused = false;
  if (dotsBox) dotsBox.innerHTML = slides.map((_,k) => `<button aria-label="Show slide ${k+1}"><span></span></button>`).join('');
  const dots = dotsBox ? [...dotsBox.children] : [];
  const ratio = (k) => { const im = slides[k] && slides[k].querySelector('img'); return im && im.naturalWidth ? im.naturalWidth / im.naturalHeight : 0; };
  function fit(){
    if (!('fit' in root.dataset)) return;
    const r = ratio(i); if (!r) return;
    const w = root.clientWidth, small = window.innerWidth < 760;
    const maxH = Math.min(small ? 460 : 560, window.innerHeight * (small ? 0.62 : 0.72));
    root.style.height = Math.round(Math.min(w / r, maxH)) + 'px';
  }
  if ('fit' in root.dataset) {
    slides.forEach(sl => { const im = sl.querySelector('img'); if (im && !im.complete) im.addEventListener('load', fit); });
    window.addEventListener('resize', fit);
  }
  function go(n){
    i = (n + slides.length) % slides.length;
    fit();
    if (mode === 'slide' && track) track.style.transform = `translateX(-${i*100}%)`;
    slides.forEach((s,k) => { s.classList.toggle('on', k===i); s.setAttribute('aria-hidden', k===i ? 'false' : 'true'); });
    dots.forEach((d,k) => d.setAttribute('aria-current', k===i));
    ext.forEach(b => b.setAttribute('aria-current', +b.dataset.goto === i));
    if (counter) counter.textContent = `${String(i+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    if (prog){ prog.classList.remove('run'); void prog.offsetWidth; prog.style.animationDuration = delay+'ms'; prog.classList.add('run'); }
  }
  dots.forEach((d,k) => d.addEventListener('click', () => go(k)));
  ext.forEach(b => b.addEventListener('click', () => go(+b.dataset.goto)));
  scope.querySelector('[data-prev]')?.addEventListener('click', () => go(i-1));
  scope.querySelector('[data-next]')?.addEventListener('click', () => go(i+1));
  root.addEventListener('mouseenter', () => { paused = true; });
  root.addEventListener('mouseleave', () => { paused = false; });
  let x0 = null;
  root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive:true });
  root.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? i+1 : i-1); x0 = null; });
  go(0);
  timers.push(setInterval(() => { if (!paused && !document.hidden) go(i+1); }, delay));
}

document.addEventListener('error', (e) => {
  const t = e.target;
  if (t && t.tagName === 'IMG' && t.hasAttribute('data-fb') && t.parentNode) { t.parentNode.classList.add('noimg'); t.remove(); }
}, true);

/* ---------- Gallery viewer: full-size photos and videos ---------- */
const lb = document.getElementById('lightbox');
let lbItems = [], lbTitle = '', lbAt = 0, lbFocus = null;
function lbShow(n){
  lbAt = (n + lbItems.length) % lbItems.length;
  const g = lbItems[lbAt];
  const stage = lb.querySelector('.lb-stage');
  stage.innerHTML = g.kind === 'video'
    ? `<video src="${g.full}" controls autoplay playsinline></video>`
    : `<img src="${g.full}" alt="${g.label || lbTitle || 'Gallery photo'}">`;
  lb.querySelector('.lb-title').innerHTML = lbTitle;
  lb.querySelector('.lb-cap').innerHTML = g.label || '';
  lb.querySelector('.lb-count').textContent = `${lbAt + 1} / ${lbItems.length}`;
  const multi = lbItems.length > 1;
  lb.querySelectorAll('[data-lb-prev],[data-lb-next]').forEach(b => { b.hidden = !multi; });
}
function lbOpen(items, index, title){
  if (!items.length) return;
  lbItems = items; lbTitle = title || '';
  lbFocus = document.activeElement;
  lb.hidden = false; document.body.style.overflow = 'hidden';
  lbShow(index);
  lb.querySelector('[data-lb-close]').focus();
}
function lbClose(){
  lb.hidden = true; document.body.style.overflow = '';
  lb.querySelector('.lb-stage').innerHTML = '';
  if (lbFocus) lbFocus.focus();
}
if (lb) {
  lb.addEventListener('click', (e) => {
    if (e.target.closest('[data-lb-close]') || e.target === lb) lbClose();
    else if (e.target.closest('[data-lb-prev]')) lbShow(lbAt - 1);
    else if (e.target.closest('[data-lb-next]')) lbShow(lbAt + 1);
  });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbAt - 1);
    if (e.key === 'ArrowRight') lbShow(lbAt + 1);
  });
  let lx = null;
  lb.addEventListener('touchstart', (e) => { lx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) lbShow(lbAt + (dx < 0 ? 1 : -1)); lx = null; });
}

function wire(){
  timers.forEach(clearInterval); timers = [];
  // Home gallery: each tile is an album cover
  document.querySelectorAll('#gallery [data-gi]').forEach(f => {
    const g = GALLERY[+f.dataset.gi];
    f.tabIndex = 0; f.setAttribute('role', 'link');
    f.setAttribute('aria-label', `Open album: ${f.querySelector('figcaption')?.textContent || 'photos'}`);
    f.addEventListener('click', () => showAlbum(g.ai));
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showAlbum(g.ai); } });
  });
  const gal = document.getElementById('gallery');
  if (gal && view === 'home' && ALBUMS.length > HOME_ALBUMS) {
    gal.insertAdjacentHTML('beforeend', `<div class="wrap allalb"><a class="fbtn" href="#albums">View all ${ALBUMS.length} albums</a></div>`);
  }
  // Album page: photos open full size
  if (view === 'album') {
    const a = ALBUMS[currentAlbum];
    document.querySelectorAll('.albumpage [data-ai]').forEach(b => b.addEventListener('click', () => lbOpen(a.items, +b.dataset.ai, a.title)));
  }
  // Videos
  document.querySelectorAll('[data-vid]').forEach(b => b.addEventListener('click', () => {
    playVideo(b.dataset.vid, true);
    document.getElementById('videos')?.querySelector('.vmain')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }));
  document.querySelector('[data-player]')?.addEventListener('click', (e) => {
    if (e.target.closest('.vposter')) playVideo(e.currentTarget.dataset.id, true);
  });
  document.querySelectorAll('[data-carousel]').forEach(carousel);
  // Lotus gallery filter
  const fb = document.querySelectorAll('[data-filter]');
  fb.forEach(b => b.addEventListener('click', () => {
    fb.forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('.t2 .gal figure').forEach(f => { f.hidden = !(b.dataset.filter === 'All' || f.dataset.cat === b.dataset.filter); });
  }));
  // Testimonial arrows: move one card at a time
  document.querySelectorAll('[data-tnav]').forEach(b => b.addEventListener('click', () => {
    const tr = document.getElementById('ttrack'); if (!tr) return;
    const step = (tr.querySelector('.tcard')?.offsetWidth || 320) + 20;
    tr.scrollBy({ left: +b.dataset.tnav * step, behavior: 'smooth' });
  }));
  // Tulsi gallery strip arrows
  document.querySelectorAll('[data-scroll]').forEach(b => b.addEventListener('click', () => {
    document.getElementById('t4strip').scrollBy({ left: +b.dataset.scroll * 360, behavior:'smooth' });
  }));
}

let view = 'home';
let currentAlbum = 0;
function showAlbum(ai){ currentAlbum = ai; view = 'album'; setTheme(current); window.scrollTo({ top: 0 }); }
let current = 'saffron';
function setTheme(id){
  const t = THEMES.find(x => x.id === id) || THEMES[0];
  current = t.id;
  let html = t.fn();
  if (POSTERS) html = html.replace(/<!--HERO-->[\s\S]*?<!--\/HERO-->/, posterHero());
  // Home page order after the Gallery: Videos, Admissions, Find our campus
  html = html.replace('<section class="findus"', videosSection() + testimonialsSection() + posterSection() + '\n  <section class="findus"');
  // The Principal's message sits right after About Us
  html = html.replace(/<section id="mission"/, principalSection() + '\n  <section id="mission"');
  const pages = { staff: staffPage, album: () => albumPage(currentAlbum), albums: albumsPage, principal: principalPage };
  if (pages[view]) html = html.replace(/<!--MAIN-->[\s\S]*<!--\/MAIN-->/, pages[view]());
  document.getElementById('site').innerHTML = html;
  document.querySelectorAll('#opts button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === t.id));
  document.title = `${NAME} | ${view === 'staff' ? 'Our Staff' : view === 'principal' ? 'Message from the Principal' : view === 'album' ? (ALBUMS[currentAlbum]?.title || 'Gallery').replace(/&amp;/g, '&') : view === 'albums' ? 'Gallery' : 'Nadergul, Hyderabad'}`;
  try { localStorage.setItem('pj-theme', t.id); } catch(e) {}
  document.getElementById('enqPanel').className = 'panel ' + t.fn.name;
  const hdr = document.querySelector('#site header');
  if (hdr) {
    hdr.classList.add('site-h');
    const nav = hdr.querySelector('nav');
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'menu-btn'; btn.setAttribute('aria-label', 'Open menu'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M4 7h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 17h16"/></svg>';
    btn.addEventListener('click', () => { const o = hdr.classList.toggle('open'); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
    if (nav) { nav.id = 'mainnav'; btn.setAttribute('aria-controls', 'mainnav'); nav.parentNode.insertBefore(btn, nav); }
  }
  wire();
}

document.getElementById('opts').innerHTML = THEMES.map((t,k) =>
  `<button data-id="${t.id}" aria-pressed="false">${t.name}</button>`).join('');
document.querySelectorAll('#opts button').forEach(b => b.addEventListener('click', () => { setTheme(b.dataset.id); window.scrollTo({ top:0 }); }));

/* ---------- In-page navigation (works without URL hashes) ---------- */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.closest('.enq')) return;
  const h = a.getAttribute('href');
  e.preventDefault();
  document.querySelector('#site header.open')?.classList.remove('open');
  if (h === '#enquire') { openEnq(); return; }
  if (h === '#staff' || h === '#albums') { view = h.slice(1); setTheme(current); window.scrollTo({ top: 0 }); return; }
  if (h === '#principal-message') { view = 'principal'; setTheme(current); window.scrollTo({ top: 0 }); return; }
  const am = /^#album-(\d+)$/.exec(h);
  if (am) { showAlbum(+am[1]); return; }
  if (view !== 'home') { view = 'home'; setTheme(current); }
  const el = h.length > 1 && document.getElementById(h.slice(1));
  if (el) el.scrollIntoView({ behavior: 'smooth' }); else window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Enquiry form (sample: nothing is sent yet) ---------- */
const enq = document.getElementById('enq'), enqForm = document.getElementById('enqForm');
let lastFocus = null;
function openEnq(){
  lastFocus = document.activeElement;
  enqForm.hidden = false; document.getElementById('enqDone').hidden = true;
  document.getElementById('enqErr').textContent = '';
  enq.classList.add('open'); document.body.style.overflow = 'hidden';
  setTimeout(() => enqForm.querySelector('input').focus(), 30);
}
function closeEnq(){
  enq.classList.remove('open'); document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
enq.addEventListener('click', (e) => { if (e.target === enq || e.target.closest('[data-close]')) closeEnq(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && enq.classList.contains('open')) closeEnq(); });
enqForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const errBox = document.getElementById('enqErr');
  const btn = enqForm.querySelector('.send');
  const f = Object.fromEntries(new FormData(enqForm));
  enqForm.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
  const digits = (f.phone || '').replace(/\D/g, '').slice(-10);
  const missing = [];
  const flag = (name) => enqForm.elements[name] && enqForm.elements[name].setAttribute('aria-invalid', 'true');
  if (!f.parent.trim()) { missing.push('parent / guardian name'); flag('parent'); }
  if (!/^[6-9]\d{9}$/.test(digits)) { missing.push('a valid 10-digit mobile number'); flag('phone'); }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((f.email || '').trim())) { missing.push('a valid email address'); flag('email'); }
  if (!f.child.trim()) { missing.push("child's name"); flag('child'); }
  if (!f.cls) { missing.push('class'); flag('cls'); }
  if (!f.consent) { missing.push('your consent to be contacted (tick the box)'); flag('consent'); }
  if (missing.length) { errBox.textContent = 'Please add ' + missing.join(', ') + '.'; return; }
  errBox.textContent = '';
  btn.disabled = true; btn.textContent = 'Sending…';
  try {
    const res = await fetch('api/enquiry.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        parent: f.parent.trim(), phone: f.phone.trim(), email: f.email.trim(), child: f.child.trim(), cls: f.cls,
        visit: f.visit || '', src: f.src || '', ref: (f.ref || '').trim(), msg: (f.msg || '').trim(), consent: Boolean(f.consent), website: f.website || ''
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      if (data.fields) Object.keys(data.fields).forEach(flag);
      errBox.textContent = data.fields ? Object.values(data.fields).join(' ') : (data.error || 'Sorry, something went wrong. Please try again or call us.');
      return;
    }
    document.getElementById('enqMsg').innerHTML =
      `We have received your enquiry for <strong>${esc(f.child.trim())}</strong> (${esc(f.cls)}). Your reference is <strong>${esc(data.ref)}</strong>.<br>` +
      `A confirmation e-mail is on its way to <strong>${esc(data.email || f.email.trim())}</strong>, and our admissions team will call you on ${esc(f.phone.trim())}.`;
    enqForm.hidden = true; document.getElementById('enqDone').hidden = false;
    enqForm.reset();
  } catch (err) {
    errBox.textContent = 'Could not reach the school website. Check your internet connection and try again, or call +91 88588 78829.';
  } finally {
    btn.disabled = false; btn.textContent = 'Send enquiry';
  }
});

let start = 'saffron';
try { start = localStorage.getItem('pj-theme') || start; } catch(e) {}
setTheme(start);
