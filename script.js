/* ═══════════════════════════════════════════════
   script.js — Akbar Adilah Portfolio
   ═══════════════════════════════════════════════ */

/* ── Isi tahun di footer ─────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ── Smooth scroll ke section ────────────────── */
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
}

/* ── Mobile menu ─────────────────────────────── */
function openMenu()  { document.getElementById('mobileMenu').classList.add('open'); }
function closeMenu() { document.getElementById('mobileMenu').classList.remove('open'); }

/* ── Navbar: efek scroll + highlight link aktif ─ */
const navbar   = document.getElementById('navbar');
const sections = ['hero', 'about', 'education', 'interests', 'portfolio', 'guestbook', 'contact'];

window.addEventListener('scroll', () => {

  /* Tambah class .scrolled saat halaman di-scroll */
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  /* Tentukan section yang sedang aktif */
  const pos = window.scrollY + 120;
  let active = 'hero';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= pos) active = id;
  });

  /* Terapkan class .active ke tombol navigasi */
  document.querySelectorAll('.nav-links button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.section === active);
  });
});

/* ── Reveal animasi saat scroll (Intersection Observer) ─ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
  .forEach(el => observer.observe(el));

/* ═══════════════════════════════════════════════
   GUESTBOOK  (data tersimpan di localStorage browser)
════════════════════════════════════════════════ */

function gbLoad() {
  try { return JSON.parse(localStorage.getItem('gb_entries') || '[]'); }
  catch { return []; }
}
function gbSave(entries) {
  localStorage.setItem('gb_entries', JSON.stringify(entries));
}

function gbRender() {
  var entries = gbLoad();
  var list = document.getElementById('gb-list');
  if (!list) return;

  if (entries.length === 0) {
    list.innerHTML = '<div class="gb-empty">Belum ada pesan. Jadilah yang pertama!</div>';
    return;
  }

  list.innerHTML = entries.map(function(e) {
    return '<div class="gb-entry">' +
      '<div class="gb-avatar">' + escHtml(e.name.charAt(0)) + '</div>' +
      '<div class="gb-body">' +
        '<div class="gb-meta">' +
          '<span class="gb-name">' + escHtml(e.name) + '</span>' +
          '<span class="gb-date">' + e.date + '</span>' +
        '</div>' +
        '<p class="gb-msg">' + escHtml(e.message) + '</p>' +
      '</div>' +
      '<button class="gb-del" onclick="gbDelete(' + e.id + ')" title="Hapus pesan">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<polyline points="3 6 5 6 21 6"/>' +
          '<path d="M19 6l-1 14H6L5 6"/>' +
          '<path d="M10 11v6M14 11v6"/>' +
          '<path d="M9 6V4h6v2"/>' +
        '</svg>' +
      '</button>' +
    '</div>';
  }).join('');
}

function gbSubmit() {
  var name = (document.getElementById('gb-name').value || '').trim();
  var msg  = (document.getElementById('gb-message').value || '').trim();
  var err  = document.getElementById('gb-error');

  if (!name || !msg) {
    err.style.display = 'block';
    return;
  }
  err.style.display = 'none';

  var entries = gbLoad();
  entries.unshift({
    id: Date.now(),
    name: name,
    message: msg,
    date: new Date().toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    })
  });
  gbSave(entries);

  document.getElementById('gb-name').value    = '';
  document.getElementById('gb-message').value = '';
  document.getElementById('gb-count').textContent = '0';
  gbRender();
}

function gbDelete(id) {
  if (!confirm('Hapus pesan ini?')) return;
  gbSave(gbLoad().filter(function(e) { return e.id !== id; }));
  gbRender();
}

function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* Counter karakter textarea */
document.addEventListener('DOMContentLoaded', function() {
  var ta = document.getElementById('gb-message');
  if (ta) {
    ta.addEventListener('input', function() {
      document.getElementById('gb-count').textContent = this.value.length;
    });
  }
  gbRender();
});
