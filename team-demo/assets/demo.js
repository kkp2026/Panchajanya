'use strict';
/* Demo copy of the team site: sample data, no server. Reading works; saving shows a "demo only" note. */
(function () {
  const DEMO_NOTE = 'Demo only: changes are not saved in this preview.';
  const U = (id, w) => `https://images.unsplash.com/${id}?w=${w || 600}&q=70&auto=format&fit=crop`;
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const stamp = (n, hm) => day(n) + ' ' + (hm || '10:15') + ':00';

  const enquiries = [
    ['Ramya Goud', '+91 90000 11111', 'ramya.g@example.com', 'Sai Charan', 'Class 1', day(4), 'Referred by school staff', 'Mrs. Kavitha (Class 1 teacher)', 'Is there an entrance test for Class 1?', 'New', '', 0],
    ['Venkatesh Rao', '+91 90000 22222', 'venkat.rao@example.com', 'Harini', 'LKG', day(6), 'Friends or family', '', 'We live in Badangpet. Is school transport available?', 'New', '', -1],
    ['Sunitha Reddy', '+91 90000 33333', 'sunitha.r@example.com', 'Aditya', 'Class 3', '', 'Google search', '', 'Please share the fee structure for 2026–27.', 'Contacted', 'Called on Monday, fee details sent on WhatsApp.', -2],
    ['Mahesh Kumar', '+91 90000 44444', 'mahesh.k@example.com', 'Lasya', 'UKG', day(2), 'Instagram', '', '', 'Visit booked', 'Visit on Saturday 10 am with both parents.', -3],
    ['Padma Latha', '+91 90000 55555', 'padma.l@example.com', 'Rithvik', 'Class 2', '', 'Banner or hoarding', '', 'Do you teach Sanskrit from Class 2?', 'In process', 'Waiting for TC from previous school.', -5],
    ['Srikanth Yadav', '+91 90000 66666', 'srikanth.y@example.com', 'Varshini', 'Nursery', '', 'Referred by school staff', 'Mr. Ravi (transport)', '', 'Admitted', 'Admission done, fee paid for Term 1.', -9],
    ['Anjali Sharma', '+91 90000 77777', 'anjali.s@example.com', 'Krishna', 'Class 4', '', 'Facebook', '', 'Looking for a mid-year admission.', 'On hold', 'Family moving in March; call back then.', -12],
    ['Naresh Babu', '+91 90000 88888', 'naresh.b@example.com', 'Tejaswi', 'Class 5', '', 'Friends or family', '', '', 'Closed', 'Chose a school closer to home.', -20],
  ].map((r, i) => ({
    id: 100 - i, ref_no: 100120 - i, parent_name: r[0], phone: r[1], email: r[2], child_name: r[3], class_sought: r[4],
    visit_date: r[5] || null, heard_from: r[6], referred_by: r[7], message: r[8], status: r[9], admin_note: r[10],
    mail_admin_sent: 1, mail_parent_sent: 1, created_at: stamp(r[11], ['09:40', '11:05', '16:20', '18:45'][i % 4]), updated_at: null, updated_by: '',
  }));
  const STATUSES = ['New', 'In process', 'Contacted', 'Visit booked', 'Admitted', 'On hold', 'Closed'];

  const banners = [
    ['../assets/images/banner-wide-1.webp', 'Recognised by the Govt. of Telangana', 2400, 900],
    ['../assets/images/banner-wide-2.webp', 'Educational Academy', 2400, 900],
    ['../assets/images/banner-wide-3.webp', 'Yoga Studio', 2400, 900],
    ['../assets/images/poster-1.webp', 'Admissions open 2026–27', 1080, 1080],
  ].map((b, i) => ({ id: 10 + i, kind: 'image', file: b[0], thumb: b[0], width: b[2], height: b[3], title: b[1], caption: '', category: '', sort_order: i }));

  const ALB = [
    ['Krishna Janmashtami 2026', '2026-08-16', 'Children dressed as Krishna and Radha, with kirtan and a skit.', ['photo-1755318412136-5c8136df7197', 'photo-1641730259879-ad98e7db7bcb', 'photo-1653794055695-4aad1194b889']],
    ['Diwali 2025', '2025-10-18', '', ['photo-1605302977140-6572a4421aef', 'photo-1635192592106-77a5aacbe1a3']],
    ['Science fair', '2025-09-12', 'Class 3 to 5 projects.', ['photo-1633828763399-e29f1cd3f4c1', 'photo-1692269725911-87697c558be1', 'photo-1692269725827-699e04a11cdf']],
    ['Yoga Day', '2025-06-21', '', ['photo-1769095214748-6275b6998455']],
  ];
  const albumItems = {};
  const albums = ALB.map((a, i) => {
    const id = 1 + i;
    albumItems[id] = a[3].map((p, j) => ({ id: id * 100 + j, kind: 'image', file: U(p, 1600), thumb: U(p, 600), width: 1600, height: 1067, title: j === 0 ? a[0] : '', caption: '', category: '', sort_order: j }));
    return { id, title: a[0], event_date: a[1], description: a[2], cover_item_id: null, created_by: 'pjsadmin', created_at: a[1] + ' 12:00:00', items: a[3].length, cover_thumb: U(a[3][0], 600) };
  });

  const testimonials = [
    [1, 'Parent name (sample)', 'Mother of a Class 2 student', 'Sample testimonial. Real ones are added here by the school, with the parent’s permission.', 1],
    [2, 'Parent name (sample)', 'Father of a UKG student', 'A second sample, to show how several testimonials are listed and re-ordered.', 1],
    [3, 'Parent name (draft)', '', 'Saved as hidden: this one would not appear on the website until "Show" is pressed.', 0],
  ].map((t) => ({ id: t[0], name: t[1], about: t[2], body: t[3], visible: t[4], created_by: 'pjsadmin', created_at: stamp(-t[0]) }));

  const users = [
    { id: 1, username: 'pjsadmin', display_name: 'Site Owner', email: 'admin@panchajanyaschool.in', role: 'admin', is_primary: 1, is_active: 1, created_at: '2026-11-21 15:05:50', last_login_at: stamp(0, '08:30') },
    { id: 2, username: 'office', display_name: 'Front office', email: '', role: 'staff', is_primary: 0, is_active: 1, created_at: '2026-11-25 10:00:00', last_login_at: stamp(-1, '17:10') },
    { id: 3, username: 'teacher1', display_name: 'Class teacher', email: '', role: 'staff', is_primary: 0, is_active: 0, created_at: '2026-11-26 10:00:00', last_login_at: null },
  ];

  const json = (data, status) => new Response(JSON.stringify(data), { status: status || 200, headers: { 'Content-Type': 'application/json' } });

  function route(url, method) {
    const u = new URL(url, location.href);
    const name = u.pathname.split('/').pop();
    const q = u.searchParams;
    if (method !== 'GET') {
      if (name === 'login.php' || name === 'logout.php') return json({ ok: true });
      return json({ ok: false, error: DEMO_NOTE });
    }
    if (name === 'me.php') return json({ ok: true, user: { username: 'pjsadmin', name: 'Site Owner', role: 'admin', primary: true, must_change: false }, csrf: 'demo' });
    if (name === 'enquiries.php') {
      const counts = {};
      enquiries.forEach((e) => (counts[e.status] = (counts[e.status] || 0) + 1));
      const term = (q.get('q') || '').toLowerCase();
      const items = enquiries.filter((e) =>
        (!q.get('status') || e.status === q.get('status')) &&
        (!q.get('class') || e.class_sought === q.get('class')) &&
        (!term || [e.parent_name, e.child_name, e.email, e.phone, e.referred_by, 'pjs-' + e.ref_no].join(' ').toLowerCase().includes(term)));
      return json({ ok: true, items, total: items.length, page: 1, per: 25, counts, statuses: STATUSES });
    }
    if (name === 'items.php') return json({ ok: true, items: q.get('section') === 'banner' ? banners : albumItems[q.get('album')] || [] });
    if (name === 'albums.php') return json({ ok: true, items: albums });
    if (name === 'testimonials.php') return json({ ok: true, items: testimonials });
    if (name === 'principal.php') return json({ ok: true, item: {"name": "", "qualification": "", "heading": "Welcome to Panchajanya School!", "body": "At Panchajanya School, we believe that education is not limited to books and examinations. It is a meaningful journey that shapes a child’s knowledge, character, and values.\n\nOur curriculum brings together academic education and spiritual education. Along with academic learning, we introduce children to the wisdom of the Bhagavad Gita, moral stories, and devotional keerthanas. We also encourage their all-round development through activities such as yoga, karate, and art and craft.\n\nWe believe that every child is unique and deserves an environment where they can learn, explore, express themselves, and grow with confidence. Our aim is to nurture responsible, disciplined, compassionate, and confident individuals who are prepared to face life with wisdom and kindness.\n\nOur vision is to nurture not only successful students but also good human beings with strong values, wisdom, confidence, and compassion.\n\nI warmly invite every parent to join us in this meaningful journey of learning and character building.", "photo": "", "photo_url": "../assets/images/principal.jpg", "updated_at": null, "updated_by": ""} });
    if (name === 'users.php') return json({ ok: true, items: users, me: 1 });
    return json({ ok: false, error: DEMO_NOTE });
  }

  const realFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input.url;
    if (/(^|\/)api\//.test(url)) return Promise.resolve(route(url, ((init && init.method) || 'GET').toUpperCase()));
    return realFetch(input, init);
  };
  window.PJS_DEMO_NOTE = DEMO_NOTE;

  // A slim ribbon so nobody mistakes the demo for the real team site.
  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.createElement('div');
    bar.className = 'demo-ribbon';
    bar.textContent = 'Demo of the team site · sample data · changes are not saved';
    document.body.prepend(bar);
  });
})();
