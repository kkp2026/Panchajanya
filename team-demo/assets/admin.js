'use strict';

/* Panchajanya School: team dashboard.
   All text from the server is inserted with textContent, never as HTML. */

const csrf = document.querySelector('meta[name="csrf"]').content;
const $ = (id) => document.getElementById(id);
const STATUSES = ['New', 'In process', 'Contacted', 'Visit booked', 'Admitted', 'On hold', 'Closed'];
let me = null;
let activeTab = 'enquiries';

/* ---------- helpers ---------- */
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v === false || v == null) return;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  });
  kids.flat().forEach((kid) => kid != null && el.append(kid.nodeType ? kid : document.createTextNode(kid)));
  return el;
}

let toastTimer = 0;
function toast(message, bad) {
  const box = $('toast');
  box.textContent = message;
  box.classList.toggle('bad', Boolean(bad));
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (box.hidden = true), 4000);
}

async function api(path, { method = 'GET', body, form } = {}) {
  const headers = {};
  let payload;
  if (method !== 'GET') headers['X-CSRF-Token'] = csrf;
  if (form) payload = form;
  else if (body) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  let response;
  try {
    response = await fetch(path, { method, headers, body: payload, credentials: 'same-origin' });
  } catch (error) {
    throw new Error('Could not reach the server.');
  }
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) {
    window.location.replace('index.html');
    throw new Error('Please sign in.');
  }
  if (data.code === 'must_change') {
    showView('force');
    throw new Error(data.error);
  }
  if (!response.ok || data.ok === false) throw new Error(data.error || 'Something went wrong.');
  return data;
}

function confirmBox(text, label = 'Confirm') {
  return new Promise((resolve) => {
    const dialog = $('confirmDialog');
    $('confirmText').textContent = text;
    $('confirmOk').textContent = label;
    dialog.addEventListener('close', () => resolve(dialog.returnValue === 'ok'), { once: true });
    dialog.returnValue = 'cancel';
    dialog.showModal();
  });
}

const fmtDay = (value) => {
  if (!value) return '';
  const d = new Date(value + 'T00:00:00');
  return isNaN(d) ? value : d.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

const fmtDate = (value) => {
  if (!value) return '';
  const d = new Date(value.replace(' ', 'T') + 'Z');
  return isNaN(d) ? value : d.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
};

/* ---------- views ---------- */
function showView(name) {
  ['force', 'enquiries', 'banners', 'gallery', 'testimonials', 'principal', 'team', 'account'].forEach((v) => ($(`view-${v}`).hidden = v !== name));
  document.querySelectorAll('#tabs button').forEach((b) => {
    b.hidden = name === 'force' || (b.hasAttribute('data-admin') && me && me.role !== 'admin');
    b.setAttribute('aria-selected', String(b.dataset.tab === name));
  });
  if (name !== 'force') activeTab = name;
  if (name === 'enquiries') loadEnquiries();
  if (name === 'banners') loadItems('banners');
  if (name === 'gallery') {
    album = null;
    loadAlbums();
  }
  if (name === 'testimonials') loadTestimonials();
  if (name === 'principal') loadPrincipal();
  if (name === 'team') loadUsers();
}

$('tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('button[data-tab]');
  if (tab) showView(tab.dataset.tab);
});

$('logoutBtn').addEventListener('click', async () => {
  try {
    await api('api/logout.php', { method: 'POST', body: {} });
  } catch (error) {
    /* leave anyway */
  }
  window.location.replace('index.html');
});

/* ---------- password forms ---------- */
document.querySelectorAll('[data-pwform]').forEach((form) => {
  const errorBox = form.querySelector('.error');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorBox.hidden = true;
    const { current, new: next, again } = form.elements;
    if (next.value !== again.value) {
      errorBox.textContent = 'The new passwords do not match.';
      errorBox.hidden = false;
      return;
    }
    try {
      await api('api/password.php', { method: 'POST', body: { current: current.value, new: next.value } });
      form.reset();
      toast('Password updated.');
      if (me.must_change) {
        me.must_change = false;
        showView('enquiries');
      }
    } catch (error) {
      errorBox.textContent = error.message;
      errorBox.hidden = false;
    }
  });
});

/* ---------- enquiries ---------- */
const state = { status: '', page: 1, q: '', cls: '' };

function enquiryQuery(extra) {
  const p = new URLSearchParams();
  if (state.status) p.set('status', state.status);
  if (state.q) p.set('q', state.q);
  if (state.cls) p.set('class', state.cls);
  Object.entries(extra || {}).forEach(([k, v]) => p.set(k, v));
  return p.toString();
}

async function loadEnquiries() {
  try {
    const data = await api('api/enquiries.php?' + enquiryQuery({ page: state.page }));
    renderChips(data.counts);
    const body = $('enqBody');
    body.replaceChildren(
      ...data.items.map((row) =>
        h(
          'tr',
          { class: 'clickable', tabindex: '0', onclick: () => openEnquiry(row), onkeydown: (e) => e.key === 'Enter' && openEnquiry(row) },
          h('td', {}, 'PJS-' + row.ref_no),
          h('td', {}, fmtDate(row.created_at)),
          h('td', {}, row.child_name, row.referred_by ? h('small', { text: 'Referred by ' + row.referred_by }) : null),
          h('td', {}, row.parent_name, h('small', { text: row.phone + ' · ' + row.email })),
          h('td', {}, row.class_sought),
          h('td', {}, fmtDay(row.visit_date) || '—'),
          h('td', {}, h('span', { class: 'tag tag--' + row.status.split(' ')[0], text: row.status }), Number(row.mail_parent_sent) ? null : h('span', { class: 'tag tag--mail', title: 'The confirmation e-mail to the parent was not sent', text: 'no e-mail' })),
        ),
      ),
    );
    $('enqEmpty').hidden = data.items.length > 0;
    const pages = Math.max(1, Math.ceil(data.total / data.per));
    $('pager').replaceChildren(
      h('button', { class: 'btn btn--ghost btn--sm', disabled: data.page <= 1, onclick: () => ((state.page -= 1), loadEnquiries()), text: 'Previous' }),
      h('span', { class: 'muted', text: `Page ${data.page} of ${pages} · ${data.total} total` }),
      h('button', { class: 'btn btn--ghost btn--sm', disabled: data.page >= pages, onclick: () => ((state.page += 1), loadEnquiries()), text: 'Next' }),
    );
  } catch (error) {
    toast(error.message, true);
  }
}

function renderChips(counts) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const make = (label, value, n) =>
    h('button', { class: 'chip', 'aria-pressed': String(state.status === value), onclick: () => ((state.status = value), (state.page = 1), loadEnquiries()) }, label, h('b', { text: String(n) }));
  $('statusChips').replaceChildren(make('All', '', total), ...STATUSES.map((s) => make(s, s, counts[s] || 0)));
}

let searchTimer = 0;
$('q').addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => ((state.q = e.target.value.trim()), (state.page = 1), loadEnquiries()), 300);
});
$('clsFilter').addEventListener('change', (e) => ((state.cls = e.target.value), (state.page = 1), loadEnquiries()));
$('csvBtn').addEventListener('click', () => {
  toast(window.PJS_DEMO_NOTE, true);
});

function openEnquiry(row) {
  const dialog = $('enqDialog');
  const form = $('enqDetail');
  const detail = [
    ['Reference', 'PJS-' + row.ref_no],
    ['Received', fmtDate(row.created_at)],
    ["Child's name", row.child_name],
    ['Class', row.class_sought],
    ['Parent / guardian', row.parent_name],
    ['Mobile', row.phone],
    ['Email', row.email],
    ['Preferred visit date', fmtDay(row.visit_date) || 'not given'],
    ['How did you hear about us?', row.heard_from || 'not given'],
    ['Referred by', row.referred_by || 'not given'],
    ['Message', row.message || 'none'],
    ['E-mails', `School alert ${Number(row.mail_admin_sent) ? 'sent' : 'NOT sent'} · Parent confirmation ${Number(row.mail_parent_sent) ? 'sent' : 'NOT sent'}`],
    ['Last updated', row.updated_at ? `${fmtDate(row.updated_at)} by ${row.updated_by}` : 'not yet'],
  ];
  const select = h('select', { id: 'enqStatus' }, ...STATUSES.map((s) => h('option', { value: s, text: s })));
  select.value = row.status;
  if (me.role !== 'admin') {
    [...select.options].forEach((o) => {
      if ((o.value === 'Closed' || row.status === 'Closed') && o.value !== row.status) o.disabled = true;
    });
  }
  const note = h('textarea', { id: 'enqNote', rows: '3', maxlength: '1000' });
  note.value = row.admin_note || '';
  const error = h('p', { class: 'error', role: 'alert', hidden: true });

  form.replaceChildren(
    h('h3', { id: 'enqTitle', text: 'Enquiry PJS-' + row.ref_no }),
    h('dl', { class: 'detail' }, ...detail.flatMap(([k, v]) => [h('dt', { text: k }), h('dd', { text: v })])),
    h('p', { class: 'row' },
      h('a', { class: 'btn btn--ghost btn--sm', href: 'tel:' + row.phone.replace(/\s/g, ''), text: 'Call ' + row.phone }),
      h('a', { class: 'btn btn--ghost btn--sm', href: 'mailto:' + row.email + '?subject=' + encodeURIComponent('Your admission enquiry PJS-' + row.ref_no), text: 'E-mail parent' }),
    ),
    h('div', { class: 'field' }, h('label', { for: 'enqStatus', text: 'Status' }), select),
    h('div', { class: 'field' }, h('label', { for: 'enqNote', text: 'Internal note' }), note),
    error,
    h(
      'div',
      { class: 'row end' },
      me.role === 'admin' ? h('button', { type: 'button', class: 'btn btn--danger btn--sm', text: 'Delete', onclick: async () => {
        if (!(await confirmBox(`Delete enquiry PJS-${row.ref_no} permanently?`, 'Delete'))) return;
        try {
          await api('api/enquiries.php', { method: 'POST', body: { action: 'delete', id: row.id } });
          dialog.close();
          toast('Enquiry deleted.');
          loadEnquiries();
        } catch (e) {
          error.textContent = e.message;
          error.hidden = false;
        }
      } }) : null,
      h('button', { type: 'button', class: 'btn btn--ghost btn--sm', text: 'Close', onclick: () => dialog.close() }),
      h('button', { type: 'button', class: 'btn btn--primary btn--sm', text: 'Save', onclick: async () => {
        try {
          await api('api/enquiries.php', { method: 'POST', body: { action: 'update', id: row.id, status: select.value, note: note.value } });
          dialog.close();
          toast('Saved.');
          loadEnquiries();
        } catch (e) {
          error.textContent = e.message;
          error.hidden = false;
        }
      } }),
    ),
  );
  dialog.showModal();
}

/* ---------- banner and gallery albums ---------- */
const SECTIONS = { banners: 'banner', gallery: 'gallery' };
let album = null; // the gallery album being viewed, or null for the album list
const itemsUrl = (view) => 'api/items.php?section=' + SECTIONS[view] + (view === 'gallery' && album ? '&album=' + album.id : '');
const thumbUrl = (section, file) => file;

function loadItems(view) {
  if (view === 'gallery' && !album) return loadAlbums();
  return loadItemGrid(view);
}

async function loadItemGrid(view) {
  const root = view === 'gallery' ? $('albumDetail') : $('view-' + view);
  const isGallery = view === 'gallery';
  try {
    const data = await api(itemsUrl(view));
    root.querySelector('[data-empty]').hidden = data.items.length > 0;
    if (isGallery) refreshAlbumHead(data.items);
    const coverId = isGallery ? effectiveCover(data.items) : 0;
    root.querySelector('[data-grid]').replaceChildren(
      ...data.items.map((item, i) =>
        h(
          'article',
          { class: 'gal-item' },
          h(
            'div',
            { class: 'gal-thumb' },
            item.kind === 'image' ? h('img', { src: thumbUrl(SECTIONS[view], item.thumb), alt: item.title || (isGallery ? 'Album photo' : 'Banner photo'), loading: 'lazy' }) : 'VIDEO',
            isGallery && Number(item.id) === coverId ? h('span', { class: 'cover-badge', text: 'Album cover' }) : null,
          ),
          h(
            'div',
            { class: 'gal-meta' },
            h('strong', { text: (isGallery ? '' : `Slide ${i + 1}: `) + (item.title || (isGallery ? 'No caption' : 'No description')) }),
            h('span', { class: 'muted', text: Number(item.width) ? `${item.width} × ${item.height} px` : item.kind === 'video' ? 'Video' : '' }),
          ),
          h(
            'div',
            { class: 'gal-actions' },
            h('button', { class: 'btn btn--ghost btn--sm', 'aria-label': 'Move earlier', disabled: i === 0, text: '←', onclick: () => moveItem(view, item.id, 'up') }),
            h('button', { class: 'btn btn--ghost btn--sm', 'aria-label': 'Move later', disabled: i === data.items.length - 1, text: '→', onclick: () => moveItem(view, item.id, 'down') }),
            isGallery && item.kind === 'image' && Number(item.id) !== coverId
              ? h('button', { class: 'btn btn--ghost btn--sm', text: 'Make cover', onclick: () => setCover(item.id) })
              : null,
            h('button', { class: 'btn btn--ghost btn--sm', text: 'Edit', onclick: () => editItem(view, item) }),
            h('button', { class: 'btn btn--danger btn--sm', text: 'Delete', onclick: () => deleteItem(view, item) }),
          ),
        ),
      ),
    );
  } catch (error) {
    toast(error.message, true);
  }
}

/* The album cover is the chosen photo, or the first photo when none is chosen. */
function effectiveCover(items) {
  const chosen = items.find((i) => Number(i.id) === Number(album.cover_item_id) && i.kind === 'image');
  const first = items.find((i) => i.kind === 'image');
  return Number((chosen || first || {}).id || 0);
}

async function moveItem(view, id, dir) {
  try {
    await api(itemsUrl(view), { method: 'POST', body: { action: 'move', id, dir } });
    loadItems(view);
  } catch (error) {
    toast(error.message, true);
  }
}

async function deleteItem(view, item) {
  const where = view === 'gallery' ? 'this album' : 'the banner';
  if (!(await confirmBox(`Delete this ${item.kind}${item.title ? ` ("${item.title}")` : ''} from ${where}?`, 'Delete'))) return;
  try {
    await api(itemsUrl(view), { method: 'POST', body: { action: 'delete', id: item.id } });
    toast(`Removed from ${where}.`);
    if (view === 'gallery' && Number(album.cover_item_id) === Number(item.id)) album.cover_item_id = null;
    loadItems(view);
  } catch (error) {
    toast(error.message, true);
  }
}

function editItem(view, item) {
  const dialog = $('editDialog');
  $('edTitleLabel').textContent = view === 'gallery' ? 'Caption' : 'Description';
  $('edTitle').value = item.title;
  dialog.addEventListener(
    'close',
    async () => {
      if (dialog.returnValue !== 'ok') return;
      try {
        await api(itemsUrl(view), { method: 'POST', body: { action: 'update', id: item.id, title: $('edTitle').value, caption: '', category: '' } });
        toast('Saved.');
        loadItems(view);
      } catch (error) {
        toast(error.message, true);
      }
    },
    { once: true },
  );
  dialog.returnValue = 'cancel';
  dialog.showModal();
}

/* Upload forms: the Banner tab and the open album share the same code. */
Object.keys(SECTIONS).forEach((view) => {
  const root = view === 'gallery' ? $('albumDetail') : $('view-' + view);
  const form = root.querySelector('[data-upload]');
  const status = root.querySelector('[data-upstatus]');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const files = [...form.elements.files.files];
    if (!files.length) {
      status.textContent = 'Choose at least one file.';
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    let done = 0;
    const problems = [];
    for (const file of files) {
      status.textContent = `Uploading ${done + problems.length + 1} of ${files.length}…`;
      const body = new FormData();
      body.append('file', file);
      body.append('title', form.elements.title.value);
      try {
        await api(itemsUrl(view), { method: 'POST', form: body });
        done += 1;
      } catch (error) {
        problems.push(`${file.name}: ${error.message}`);
      }
    }
    button.disabled = false;
    status.textContent = `${done} uploaded.` + (problems.length ? ' Problems: ' + problems.join(' | ') : '');
    if (done) {
      form.reset();
      toast(`${done} item${done === 1 ? '' : 's'} added. ${done === 1 ? 'It is' : 'They are'} live on the website.`);
      loadItems(view);
    }
  });
});

/* ---------- albums ---------- */
const albumDate = (a) => (a.event_date ? fmtDay(a.event_date) : 'No date');

async function loadAlbums() {
  $('albumsList').hidden = false;
  $('albumDetail').hidden = true;
  try {
    const data = await api('api/albums.php');
    $('albumEmpty').hidden = data.items.length > 0;
    $('albumGrid').replaceChildren(
      ...data.items.map((a) =>
        h(
          'article',
          { class: 'gal-item album-card' },
          h(
            'button',
            { class: 'gal-thumb album-open', type: 'button', 'aria-label': 'Open album ' + a.title, onclick: () => openAlbum(a) },
            a.cover_thumb ? h('img', { src: thumbUrl('gallery', a.cover_thumb), alt: '', loading: 'lazy' }) : h('span', { text: Number(a.items) ? 'Videos only' : 'Empty album' }),
          ),
          h('div', { class: 'gal-meta' }, h('strong', { text: a.title }), h('span', { class: 'muted', text: `${albumDate(a)} · ${a.items} item${Number(a.items) === 1 ? '' : 's'}` })),
          h('div', { class: 'gal-actions' }, h('button', { class: 'btn btn--primary btn--sm', text: 'Open', onclick: () => openAlbum(a) })),
        ),
      ),
    );
  } catch (error) {
    toast(error.message, true);
  }
}

function openAlbum(a) {
  album = { ...a };
  $('albumsList').hidden = true;
  $('albumDetail').hidden = false;
  $('albumDetail').querySelector('[data-upstatus]').textContent = '';
  refreshAlbumHead();
  loadItemGrid('gallery');
  window.scrollTo({ top: 0 });
}

function refreshAlbumHead(items) {
  $('adTitle').textContent = album.title;
  const count = items ? items.length : Number(album.items);
  $('adMeta').textContent = `${albumDate(album)} · ${count} item${count === 1 ? '' : 's'}` + (album.description ? ` · ${album.description}` : '');
}

async function setCover(itemId) {
  try {
    await api('api/albums.php', { method: 'POST', body: { action: 'cover', id: album.id, item_id: itemId } });
    album.cover_item_id = itemId;
    toast('Album cover updated.');
    loadItemGrid('gallery');
  } catch (error) {
    toast(error.message, true);
  }
}

$('albumBack').addEventListener('click', () => {
  album = null;
  loadAlbums();
});

$('albumForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorBox = $('albumError');
  errorBox.hidden = true;
  try {
    const res = await api('api/albums.php', { method: 'POST', body: { action: 'create', title: $('alTitle').value, date: $('alDate').value, description: $('alDesc').value } });
    const created = { id: res.id, title: $('alTitle').value.trim(), event_date: $('alDate').value || null, description: $('alDesc').value.trim(), cover_item_id: null, items: 0 };
    $('albumForm').reset();
    toast('Album created. Now add its photos.');
    openAlbum(created);
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.hidden = false;
  }
});

$('albumEdit').addEventListener('click', () => {
  const dialog = $('albumDialog');
  $('aeTitle').value = album.title;
  $('aeDate').value = album.event_date || '';
  $('aeDesc').value = album.description || '';
  $('aeError').hidden = true;
  dialog.returnValue = 'cancel';
  dialog.showModal();
});

$('albumEditForm').addEventListener('submit', async (event) => {
  if (event.submitter && event.submitter.value !== 'ok') return;
  event.preventDefault();
  try {
    await api('api/albums.php', { method: 'POST', body: { action: 'update', id: album.id, title: $('aeTitle').value, date: $('aeDate').value, description: $('aeDesc').value } });
    album.title = $('aeTitle').value.trim();
    album.event_date = $('aeDate').value || null;
    album.description = $('aeDesc').value.trim();
    $('albumDialog').close();
    refreshAlbumHead();
    loadItemGrid('gallery');
    toast('Album saved.');
  } catch (error) {
    $('aeError').textContent = error.message;
    $('aeError').hidden = false;
  }
});

$('albumDelete').addEventListener('click', async () => {
  if (!(await confirmBox(`Delete the album "${album.title}" and all its photos and videos? This cannot be undone.`, 'Delete album'))) return;
  try {
    await api('api/albums.php', { method: 'POST', body: { action: 'delete', id: album.id } });
    toast('Album deleted.');
    album = null;
    loadAlbums();
  } catch (error) {
    toast(error.message, true);
  }
});

/* ---------- testimonials ---------- */
async function loadTestimonials() {
  try {
    const data = await api('api/testimonials.php');
    $('tmEmpty').hidden = data.items.length > 0;
    $('tmList').replaceChildren(
      ...data.items.map((t, i) => {
        const shown = Number(t.visible) === 1;
        return h(
          'article',
          { class: 'tm-item' + (shown ? '' : ' is-hidden') },
          h('blockquote', { text: t.body }),
          h('div', { class: 'tm-who' }, h('strong', { text: t.name }), t.about ? h('span', { class: 'muted', text: t.about }) : null),
          h('span', { class: 'pill ' + (shown ? 'pill--ok' : 'pill--off'), text: shown ? 'On website' : 'Hidden' }),
          h(
            'div',
            { class: 'gal-actions' },
            h('button', { class: 'btn btn--ghost btn--sm', 'aria-label': 'Move earlier', disabled: i === 0, text: '↑', onclick: () => tmAction({ action: 'move', id: t.id, dir: 'up' }) }),
            h('button', { class: 'btn btn--ghost btn--sm', 'aria-label': 'Move later', disabled: i === data.items.length - 1, text: '↓', onclick: () => tmAction({ action: 'move', id: t.id, dir: 'down' }) }),
            h('button', { class: 'btn btn--ghost btn--sm', text: shown ? 'Hide' : 'Show', onclick: () => tmAction({ action: 'visible', id: t.id, visible: !shown }, shown ? 'Hidden from the website.' : 'Now on the website.') }),
            h('button', { class: 'btn btn--ghost btn--sm', text: 'Edit', onclick: () => editTestimonial(t) }),
            h('button', { class: 'btn btn--danger btn--sm', text: 'Delete', onclick: () => deleteTestimonial(t) }),
          ),
        );
      }),
    );
  } catch (error) {
    toast(error.message, true);
  }
}

async function tmAction(body, message) {
  try {
    await api('api/testimonials.php', { method: 'POST', body });
    if (message) toast(message);
    loadTestimonials();
  } catch (error) {
    toast(error.message, true);
  }
}

async function deleteTestimonial(t) {
  if (!(await confirmBox(`Delete the testimonial from ${t.name}? This cannot be undone.`, 'Delete'))) return;
  tmAction({ action: 'delete', id: t.id }, 'Testimonial deleted.');
}

$('tmBody').addEventListener('input', () => {
  $('tmCount').textContent = `${$('tmBody').value.length} / 700 characters`;
});

$('tmForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorBox = $('tmError');
  errorBox.hidden = true;
  try {
    const visible = $('tmVisible').checked;
    await api('api/testimonials.php', { method: 'POST', body: { action: 'create', name: $('tmName').value, about: $('tmAbout').value, body: $('tmBody').value, visible } });
    $('tmForm').reset();
    $('tmCount').textContent = 'Up to 700 characters.';
    toast(visible ? 'Testimonial added. It is live on the website.' : 'Testimonial saved as hidden.');
    loadTestimonials();
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.hidden = false;
  }
});

let tmEditing = null;
function editTestimonial(t) {
  tmEditing = t;
  $('teName').value = t.name;
  $('teAbout').value = t.about || '';
  $('teBody').value = t.body;
  $('teError').hidden = true;
  $('tmDialog').returnValue = 'cancel';
  $('tmDialog').showModal();
}

$('tmEditForm').addEventListener('submit', async (event) => {
  if (event.submitter && event.submitter.value !== 'ok') return;
  event.preventDefault();
  try {
    await api('api/testimonials.php', { method: 'POST', body: { action: 'update', id: tmEditing.id, name: $('teName').value, about: $('teAbout').value, body: $('teBody').value } });
    $('tmDialog').close();
    toast('Saved.');
    loadTestimonials();
  } catch (error) {
    $('teError').textContent = error.message;
    $('teError').hidden = false;
  }
});

/* ---------- principal's message ---------- */
const prPhotoUrl = (file) => '../assets/images/principal.jpg';
let prResetPhoto = false;
function fillPrincipal(p) {
  $('prName').value = p.name || '';
  $('prQual').value = p.qualification || '';
  $('prHeading').value = p.heading || '';
  $('prBody').value = p.body || '';
  $('prImg').src = prPhotoUrl(p.photo);
  $('prReset').hidden = !p.photo;
  $('prFile').value = '';
  prResetPhoto = false;
  $('prUpdated').textContent = p.updated_at ? `Last saved ${p.updated_at.slice(0, 16)} by ${p.updated_by}` : 'Showing the message supplied by the school (not yet edited here).';
}
async function loadPrincipal() {
  $('prError').hidden = true;
  try {
    fillPrincipal((await api('api/principal.php')).item);
  } catch (error) {
    toast(error.message, true);
  }
}
$('prFile').addEventListener('change', () => {
  const f = $('prFile').files[0];
  if (f) {
    $('prImg').src = URL.createObjectURL(f);
    prResetPhoto = false;
  }
});
$('prReset').addEventListener('click', () => {
  prResetPhoto = true;
  $('prFile').value = '';
  $('prImg').src = prPhotoUrl('');
  toast('Press "Save message" to switch back to the original photo.');
});
$('prForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorBox = $('prError');
  errorBox.hidden = true;
  const form = new FormData();
  form.append('name', $('prName').value);
  form.append('qualification', $('prQual').value);
  form.append('heading', $('prHeading').value);
  form.append('body', $('prBody').value);
  if ($('prFile').files[0]) form.append('photo', $('prFile').files[0]);
  else if (prResetPhoto) form.append('remove_photo', '1');
  $('prSave').disabled = true;
  try {
    fillPrincipal((await api('api/principal.php', { method: 'POST', form })).item);
    toast('Saved. The home page now shows this message.');
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.hidden = false;
  } finally {
    $('prSave').disabled = false;
  }
});

/* ---------- team ---------- */
async function loadUsers() {
  try {
    const data = await api('api/users.php');
    $('userBody').replaceChildren(
      ...data.items.map((u) => {
        const self = Number(u.id) === data.me;
        const locked = self || Number(u.is_primary) === 1;
        return h(
          'tr',
          {},
          h('td', {}, u.username, Number(u.is_primary) ? h('small', { text: 'Primary admin' }) : null),
          h('td', {}, u.display_name),
          h('td', {}, u.role === 'admin' ? 'Administrator' : 'Staff'),
          h('td', {}, Number(u.is_active) ? 'Active' : 'Disabled'),
          h('td', {}, u.last_login_at ? fmtDate(u.last_login_at) : 'never'),
          h(
            'td',
            { class: 'row' },
            h('button', { class: 'btn btn--ghost btn--sm', text: 'Reset password', disabled: Number(u.is_primary) === 1 && !self, onclick: () => resetUser(u) }),
            h('button', { class: 'btn btn--ghost btn--sm', text: Number(u.is_active) ? 'Disable' : 'Enable', disabled: locked, onclick: () => userAction(u, 'toggle') }),
            h('button', { class: 'btn btn--danger btn--sm', text: 'Delete', disabled: locked, onclick: async () => (await confirmBox(`Delete user ${u.username}?`, 'Delete')) && userAction(u, 'delete') }),
          ),
        );
      }),
    );
  } catch (error) {
    toast(error.message, true);
  }
}

async function userAction(u, action, extra) {
  try {
    await api('api/users.php', { method: 'POST', body: { action, id: u.id, ...extra } });
    toast('Done.');
    loadUsers();
  } catch (error) {
    toast(error.message, true);
  }
}

function resetUser(u) {
  const pw = window.prompt(`New temporary password for ${u.username} (12+ characters, upper and lower case, a number and a symbol):`);
  if (pw) userAction(u, 'reset', { password: pw });
}

$('userForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorBox = $('userError');
  errorBox.hidden = true;
  try {
    await api('api/users.php', {
      method: 'POST',
      body: { action: 'create', username: $('nuName').value, display_name: $('nuDisp').value, role: $('nuRole').value, password: $('nuPass').value },
    });
    $('userForm').reset();
    toast('User created. They will be asked to change the password at first sign-in.');
    loadUsers();
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.hidden = false;
  }
});

/* ---------- start ---------- */
(async function init() {
  try {
    const data = await api('api/me.php');
    me = { ...data.user, must_change: data.user.must_change };
    $('whoami').textContent = `${data.user.name} · ${data.user.role === 'admin' ? 'Administrator' : 'Staff'}`;
    showView(data.user.must_change ? 'force' : 'enquiries');
  } catch (error) {
    toast(error.message, true);
  }
})();
