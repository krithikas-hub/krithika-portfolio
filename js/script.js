/* =====================================================================
   EDIT YOUR CONTENT HERE
   ===================================================================== */

const EMAIL = "krithikas0507@gmail.com";

// Add your real links. Leave "" to hide an icon.
const SOCIALS = [
  { icon: "fab fa-linkedin-in", label: "LinkedIn", url: "https://www.linkedin.com/in/krithika-s" },
  { icon: "fab fa-github",      label: "GitHub",   url: "https://github.com/krithikas-hub" }
];

/* CERTIFICATES  (images + PDFs live in the certificates/ folder)
   To add one: drop its .jpg and .pdf in certificates/ and add a line below.
   thumb = small preview, file = full-size image, pdf = original PDF
   group + sub decide where it appears (see CERT_GROUPS just below) */
const C = "certificates/";
const CERT_GROUPS = [
  { name: "Learning", icon: "fa-graduation-cap", blurb: "Courses and certifications I completed to build my skills.",
    subs: ["Courses & Certifications"] },
  { name: "Competitions", icon: "fa-trophy", blurb: "Hackathons, tech events, coding contests and quizzes I took part in.",
    subs: ["Hackathons & Tech Events", "Coding Contests & Quizzes"] }
];
const CERTIFICATES = [
  { title: "Introduction to Industry 4.0 & Industrial IoT", issuer: "NPTEL · IIT Kharagpur", date: "Jul–Oct 2026", group: "Learning", sub: "Courses & Certifications", badge: "Elite · 68%",
    file: C+"nptel-industry-4-iiot-2026.jpg", thumb: C+"nptel-industry-4-iiot-2026-thumb.jpg", pdf: C+"nptel-industry-4-iiot-2026.pdf" },
  { title: "Introduction to Internet of Things", issuer: "NPTEL · IIT Kharagpur", date: "Jul–Oct 2025", group: "Learning", sub: "Courses & Certifications", badge: "Elite + Silver · 77%",
    file: C+"nptel-internet-of-things-2025.jpg", thumb: C+"nptel-internet-of-things-2025-thumb.jpg", pdf: C+"nptel-internet-of-things-2025.pdf" },
  { title: "MongoDB Basics for Students", issuer: "MongoDB", date: "2025", group: "Learning", sub: "Courses & Certifications", badge: "Proof of completion",
    file: C+"mongodb-basics-for-students.jpg", thumb: C+"mongodb-basics-for-students-thumb.jpg", pdf: C+"mongodb-basics-for-students.pdf" },
  { title: "Young Turks 2025 — Certificate of Merit", issuer: "Naukri Campus", date: "29 Sep 2025", group: "Competitions", sub: "Coding Contests & Quizzes", badge: "98.97 percentile",
    file: C+"young-turks-2025-merit.jpg", thumb: C+"young-turks-2025-merit-thumb.jpg", pdf: C+"young-turks-2025-merit.pdf" },
  { title: "TNWISE 2026 Hackathon — Smart Agriculture & Rural Innovation", issuer: "TANCAM · Kumaraguru College of Technology", date: "12 Mar 2026", group: "Competitions", sub: "Hackathons & Tech Events", badge: "Hackathon",
    file: C+"tnwise-2026-hackathon.jpg", thumb: C+"tnwise-2026-hackathon-thumb.jpg", pdf: C+"tnwise-2026-hackathon.pdf" },
  { title: "FIESTAA’26 — Neural Hack (AI & ML)", issuer: "KPR Institute of Engineering and Technology", date: "20–21 Feb 2026", group: "Competitions", sub: "Hackathons & Tech Events", badge: "Participation",
    file: C+"fiestaa26-neural-hack.jpg", thumb: C+"fiestaa26-neural-hack-thumb.jpg", pdf: C+"fiestaa26-neural-hack.pdf" },
  { title: "FIESTAA’26 — Cypher Relay (CSE)", issuer: "KPR Institute of Engineering and Technology", date: "20–21 Feb 2026", group: "Competitions", sub: "Hackathons & Tech Events", badge: "Participation",
    file: C+"fiestaa26-cypher-relay.jpg", thumb: C+"fiestaa26-cypher-relay-thumb.jpg", pdf: C+"fiestaa26-cypher-relay.pdf" },
  { title: "FIESTAA’26 — Black Box Challenge (IT)", issuer: "KPR Institute of Engineering and Technology", date: "20–21 Feb 2026", group: "Competitions", sub: "Hackathons & Tech Events", badge: "Participation",
    file: C+"fiestaa26-black-box-challenge.jpg", thumb: C+"fiestaa26-black-box-challenge-thumb.jpg", pdf: C+"fiestaa26-black-box-challenge.pdf" },
  { title: "Code Craze — MECHNOTRON 2K25", issuer: "Coimbatore Institute of Technology", date: "21 Mar 2025", group: "Competitions", sub: "Hackathons & Tech Events", badge: "Symposium event",
    file: C+"mechnotron-2k25-code-craze.jpg", thumb: C+"mechnotron-2k25-code-craze-thumb.jpg", pdf: C+"mechnotron-2k25-code-craze.pdf" },
  { title: "Codequezt #22 Coding Challenge", issuer: "Naukri Campus", date: "3 Aug 2025", group: "Competitions", sub: "Coding Contests & Quizzes", badge: "Participation",
    file: C+"naukri-codequezt-22.jpg", thumb: C+"naukri-codequezt-22-thumb.jpg", pdf: C+"naukri-codequezt-22.pdf" },
  { title: "Codequezt #21 Coding Challenge", issuer: "Naukri Campus", date: "6 Jul 2025", group: "Competitions", sub: "Coding Contests & Quizzes", badge: "Participation",
    file: C+"naukri-codequezt-21.jpg", thumb: C+"naukri-codequezt-21-thumb.jpg", pdf: C+"naukri-codequezt-21.pdf" },
  { title: "RBI@90 Nationwide Online Quiz 2024", issuer: "Reserve Bank of India", date: "20 Sep 2024", group: "Competitions", sub: "Coding Contests & Quizzes", badge: "Participation",
    file: C+"rbi-90-quiz-2024.jpg", thumb: C+"rbi-90-quiz-2024-thumb.jpg", pdf: C+"rbi-90-quiz-2024.pdf" }
];

/* PROJECTS
   For the two farm projects: paste your website address in  demo: "https://..."
   -> the card, its image and the "Open website" button will all open that site in a new tab.
   Leave "" and no link is shown. (code: is an optional GitHub link) */
const PROJECTS = [
  { title: "Skillswitch App", cat: "Full-stack", icon: "fa-shuffle", grad: ["#ff6b4a","#ffb36b"],
    desc: "A skill-development platform that connects learners with courses, mentors and career paths to help them switch into new technology roles.",
    tech: ["React","Node.js","Express","MongoDB"], demo: "", code: "" },
  { title: "GST Smart Assist", cat: "Full-stack", icon: "fa-file-invoice", grad: ["#6c4cff","#b18cff"],
    desc: "A GST and invoice management app with Google sign-in and PDF invoice generation.",
    tech: ["React","Express","MongoDB","Google OAuth"], demo: "", code: "" },
  { title: "StudySync", cat: "Full-stack", icon: "fa-user-group", grad: ["#00b894","#55efc4"],
    desc: "A collaborative study platform where classmates can organise tasks and work through coursework together.",
    tech: ["React","Node.js","MongoDB"], demo: "", code: "" },
  { title: "Smart Farm System", cat: "IoT & Agri-tech", icon: "fa-solar-panel", grad: ["#1e8f5a","#7ddc7a"],
    desc: "A solar-powered smart farm dashboard for small and rural farmers. It tracks sunlight, panel voltage and battery level, charts power output and water flow in real time, and lets the farmer start or stop the irrigation pump — set up with the farm's land size, soil type and crop.",
    tech: ["Solar Energy","Smart Irrigation","Live Dashboard","Charts"],
    demo: "https://rbavani-hub.github.io/smart_farm_system_/",
    code: "" },
  { title: "Farmer Crop Monitoring", cat: "IoT & Agri-tech", icon: "fa-seedling", grad: ["#2f9e44","#a9e34b"],
    desc: "A smart crop monitoring system that uses IoT sensors and machine learning to analyse soil moisture, detect crop diseases through image processing and send real-time alerts to farmers for better harvest management.",
    tech: ["IoT","Machine Learning","OpenCV","Web API"],
    demo: "https://rbavani-hub.github.io/smart_irrigation/",
    code: "" }
];

const ROLES = ["B.Tech IT student","web developer","problem solver","team player","lifelong learner"];
const MARQUEE = ["Web Development","React","Node.js","MongoDB","Java","C++","Problem Solving","UI Design","Teamwork"];

/* =====================================================================
   SITE LOGIC (no need to edit below)
   ===================================================================== */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast = (m) => { const t=$('#toast'); t.textContent=m; t.classList.add('show'); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('show'),2200); };

$('#yr').textContent = new Date().getFullYear();
$('#emailText').textContent = EMAIL;

/* Theme */
const root = document.documentElement;
try { const saved = localStorage.getItem('theme'); if (saved) root.dataset.theme = saved; } catch(e){}
const syncThemeIcon = () => $('#themeBtn i').className = root.dataset.theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
syncThemeIcon();
$('#themeBtn').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch(e){}
  syncThemeIcon();
};

/* Nav */
$('#menuBtn').onclick = () => $('#navLinks').classList.toggle('open');
$$('#navLinks a').forEach(a => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));
const sections = $$('main section[id]');
addEventListener('scroll', () => {
  $('#navbar').classList.toggle('scrolled', scrollY > 30);
  const h = document.documentElement;
  $('#progress').style.width = (scrollY / (h.scrollHeight - h.clientHeight) * 100) + '%';
  let cur = '';
  sections.forEach(s => { if (scrollY >= s.offsetTop - 160) cur = s.id; });
  $$('#navLinks a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}, { passive: true });

/* Cursor glow */
addEventListener('pointermove', e => { const g=$('#glow'); g.style.left=e.clientX+'px'; g.style.top=e.clientY+'px'; });

/* Typed roles */
(function(){
  const el = $('#typed'); let i=0, j=0, del=false;
  (function tick(){
    const w = ROLES[i];
    el.textContent = w.slice(0, j);
    if (!del && j === w.length) { del = true; return setTimeout(tick, 1400); }
    if (del && j === 0) { del = false; i = (i+1) % ROLES.length; }
    j += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 85);
  })();
})();

/* Marquee */
$('#marquee').innerHTML = [...MARQUEE, ...MARQUEE].map(t => `<span>${esc(t)}</span>`).join('');

/* Filters helper */
function buildFilters(container, items, key, onChange) {
  const cats = ['All', ...new Set(items.map(x => x[key]))];
  container.innerHTML = cats.map((c,i) => `<button class="filter${i?'':' active'}" data-f="${esc(c)}">${esc(c)}</button>`).join('');
  container.onclick = e => {
    const b = e.target.closest('.filter'); if (!b) return;
    $$('.filter', container).forEach(x => x.classList.toggle('active', x === b));
    onChange(b.dataset.f);
  };
}

/* Projects */
$('#projCount').dataset.count = PROJECTS.length;
$('#projectGrid').innerHTML = PROJECTS.map((p,i) => {
  const go = p.demo ? ` href="${esc(p.demo)}" target="_blank" rel="noopener"` : '';
  const T = p.demo ? 'a' : 'div';              // clickable only when a website link is set
  return `
  <article class="project reveal" data-cat="${esc(p.cat)}">
    <${T} class="p-cover${p.demo ? ' linked' : ''}"${go} style="background:linear-gradient(135deg,${p.grad[0]},${p.grad[1]})"${p.demo ? ` aria-label="Open ${esc(p.title)} website"` : ''}>
      <span class="p-num">0${i+1} / 0${PROJECTS.length}</span><i class="fas ${esc(p.icon)}"></i>
      ${p.demo ? '<span class="p-visit">Visit website <i class="fas fa-arrow-up-right-from-square"></i></span>' : ''}
    </${T}>
    <div class="p-body">
      <h3>${p.demo ? `<a${go}>${esc(p.title)}</a>` : esc(p.title)}</h3><p>${esc(p.desc)}</p>
      <div class="tags">${p.tech.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="p-links">
        ${p.demo ? `<a class="btn btn-primary btn-sm"${go}><i class="fas fa-arrow-up-right-from-square"></i> Open website</a>` : ''}
        ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener"><i class="fab fa-github"></i> Source</a>` : ''}
      </div>
    </div>
  </article>`; }).join('');
buildFilters($('#projectFilters'), PROJECTS, 'cat', f =>
  $$('.project').forEach(c => c.classList.toggle('hide', f !== 'All' && c.dataset.cat !== f)));

/* 3D tilt on project cards (desktop only) */
if (matchMedia('(pointer:fine)').matches) {
  $$('.project').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

/* Certificates */
$('#certCount').dataset.count = CERTIFICATES.length;
const certCard = (c, i) => `
  <button class="cert reveal" data-i="${i}" data-group="${esc(c.group)}" aria-label="View ${esc(c.title)}">
    <div class="c-thumb">
      <div class="c-ph"><i class="fas fa-award"></i><small>Certificate</small><b>${esc(c.title)}</b></div>
      <img src="${esc(c.thumb || c.file)}" alt="${esc(c.title)}" loading="lazy"
           onload="this.classList.toggle('portrait', this.naturalHeight > this.naturalWidth); this.previousElementSibling.remove()" onerror="this.remove()">
      ${c.badge ? `<span class="c-badge">${esc(c.badge)}</span>` : ''}
      <span class="c-zoom"><i class="fas fa-magnifying-glass-plus"></i></span>
    </div>
    <div class="c-info"><h4>${esc(c.title)}</h4><p><span>${esc(c.issuer)}</span><span>${esc(c.date)}</span></p></div>
  </button>`;
const slug = t => t.toLowerCase().replace(/[^a-z]+/g, '-');
$('#certJump').innerHTML = CERT_GROUPS.map(g =>
  `<a href="#grp-${slug(g.name)}"><i class="fas ${g.icon}"></i> ${esc(g.name)} <b>${CERTIFICATES.filter(c => c.group === g.name).length}</b></a>`).join('');
$('#certGroups').innerHTML = CERT_GROUPS.map(g => {
  const inGroup = CERTIFICATES.filter(c => c.group === g.name);
  const subs = g.subs.map(sub => {
    const items = CERTIFICATES.map((c,i) => [c,i]).filter(([c]) => c.group === g.name && c.sub === sub);
    if (!items.length) return '';
    return (g.subs.length > 1 ? `<div class="sub-head">${esc(sub)} <small>${items.length}</small></div>` : '') +
           `<div class="cert-grid">${items.map(([c,i]) => certCard(c,i)).join('')}</div>`;
  }).join('');
  return `<div class="cert-group" id="grp-${slug(g.name)}">
    <div class="group-head reveal"><div class="ic"><i class="fas ${g.icon}"></i></div>
      <div><h3>${esc(g.name)}</h3><p>${esc(g.blurb)}</p></div><span class="count">${inGroup.length}</span></div>${subs}</div>`;
}).join('');

/* Modals */
let lastFocus = null;
function openModal(m) { lastFocus = document.activeElement; m.classList.add('open'); document.body.style.overflow='hidden'; $('[data-close]', m).focus(); }
function closeModal(m) { m.classList.remove('open'); document.body.style.overflow=''; if (m.id==='resumeModal') $('#resumeBody').innerHTML=''; if (lastFocus) lastFocus.focus(); }
$$('.modal').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); });
});

/* Resume */
$$('[data-open-resume]').forEach(b => b.addEventListener('click', () => {
  $('#resumeBody').innerHTML = `
    <object data="resume.pdf#view=FitH" type="application/pdf">
      <div class="fallback">
        <i class="fas fa-file-pdf"></i>
        <h4>Resume preview isn't available here</h4>
        <p>If you're the site owner, save your resume as <code>resume.pdf</code> next to <code>index.html</code>.<br>On some phones PDFs can't be previewed — use the button below.</p>
        <a class="btn btn-primary" href="resume.pdf" target="_blank" rel="noopener"><i class="fas fa-up-right-from-square"></i> Open resume</a>
      </div>
    </object>`;
  openModal($('#resumeModal'));
}));

/* Certificate lightbox */
let cur = 0, shown = [];
function showCert(i, list) {
  if (list) shown = list;
  cur = i;
  const c = CERTIFICATES[cur], stage = $('#lbStage');
  $('#lbTitle').textContent = c.title;
  $('#lbPdf').href = c.pdf || c.file;
  $('#lbMeta').innerHTML = `<b>${esc(c.issuer)}</b> · ${esc(c.date)} &nbsp;·&nbsp; ${shown.indexOf(cur)+1}/${shown.length}`;
  stage.innerHTML = `<img src="${esc(c.file)}" alt="${esc(c.title)}">`;
  $('img', stage).onerror = () => stage.innerHTML = `<div class="lb-ph"><i class="fas fa-award"></i><h4>${esc(c.title)}</h4><p>${esc(c.issuer)} · ${esc(c.date)}</p></div>`;
}
const step = d => { const k = shown.indexOf(cur); showCert(shown[(k + d + shown.length) % shown.length]); };
$('#certGroups').addEventListener('click', e => {
  const b = e.target.closest('.cert'); if (!b) return;
  // Prev/Next stays inside the same group (Learning or Competitions)
  const visible = CERTIFICATES.map((c,i) => c.group === b.dataset.group ? i : -1).filter(i => i >= 0);
  showCert(+b.dataset.i, visible); openModal($('#certModal'));
});
$('#lbPrev').onclick = () => step(-1);
$('#lbNext').onclick = () => step(1);
addEventListener('keydown', e => {
  const open = $('.modal.open'); if (!open) return;
  if (e.key === 'Escape') closeModal(open);
  if (open.id === 'certModal') { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }
});

/* Contact */
$('#copyEmail').onclick = () => {
  const done = () => toast('Email copied!');
  (navigator.clipboard ? navigator.clipboard.writeText(EMAIL).then(done) : Promise.reject()).catch(() => { prompt('Copy my email:', EMAIL); });
};
$('#socials').innerHTML = SOCIALS.filter(s => s.url).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}"><i class="${esc(s.icon)}"></i></a>`).join('');
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const body = `${$('#fmsg').value}\n\n— ${$('#fname').value} (${$('#femail').value})`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent($('#fsubject').value)}&body=${encodeURIComponent(body)}`;
  toast('Opening your email app…');
});

/* Reveal on scroll + counters */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const t = en.target; t.classList.add('in'); io.unobserve(t);
  // once revealed, hand control back to the element's own hover/tilt styles
  setTimeout(() => { t.classList.remove('reveal','in'); t.style.transitionDelay = ''; }, 1200);
  $$('[data-count]', en.target).forEach(countUp);
}), { threshold: .12 });
$$('.reveal').forEach((el,i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
function countUp(el) {
  const end = +el.dataset.count, t0 = performance.now();
  (function step(t){ const p = Math.min((t-t0)/1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1-p, 3))); if (p<1) requestAnimationFrame(step); })(t0);
}
