/* ───── HERO VIDEO LOADER ───── */
const heroVideo = document.getElementById('heroVideo');
const heroVideoLoader = document.getElementById('heroVideoLoader');
if (heroVideo && heroVideoLoader) {
  const showVideo = () => {
    heroVideo.classList.add('ready');
    heroVideoLoader.classList.add('hidden');
    setTimeout(() => heroVideoLoader.remove(), 900);
  };
  if (heroVideo.readyState >= 2) {
    showVideo();
  } else {
    heroVideo.addEventListener('loadeddata', showVideo, { once: true });
    // Safety net : force-show après 8s même si loadeddata n'a pas firé
    setTimeout(() => {
      if (!heroVideo.classList.contains('ready')) showVideo();
    }, 8000);
  }
}

/* ───── NAV ───── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});
const ham = document.getElementById('hamburger');
const mm = document.getElementById('mobileMenu');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mm.classList.toggle('open');
});
mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  ham.classList.remove('open');
  mm.classList.remove('open');
}));

/* ───── HERO LETTER ANIM ───── */
const title = document.getElementById('heroTitle');
const words = [...title.querySelectorAll('.word')];
let totalDelay = 0.4;
words.forEach((w) => {
  const txt = w.textContent;
  w.innerHTML = '';
  [...txt].forEach((ch, ci) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = ch === ' ' ? '\u00a0' : ch;
    span.style.animationDelay = (totalDelay + ci * 0.04) + 's';
    w.appendChild(span);
  });
  totalDelay += txt.length * 0.04 + 0.08;
});

/* ───── SCROLL REVEAL ───── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: .15, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal,.reveal-stagger').forEach(el => io.observe(el));

/* ───── COUNTERS ───── */
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = +el.dataset.count;
      const dur = 1800;
      const start = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    }
  });
}, { threshold: .5 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

/* ───── DESTINATIONS MODAL ───── */
const destinationsData = {
  paris: {
    era: "1889 · Belle Époque · Paris",
    title: "Paris, la <em>Ville Lumière</em>",
    desc: "Sept jours au cœur de l'Exposition universelle. Vous logerez dans un hôtel particulier du VIIIe arrondissement, habillé par nos stylistes d'époque, et guidé par un ancien professeur du Collège de France. Dîners en ville, soirées à l'Opéra, matinées aux ateliers de Monet.",
    h: [
      "Inauguration privée de la Tour Eiffel (accès VIP)",
      "Dîner au Café Anglais avec personnalités d'époque",
      "Soirée au Moulin Rouge (ouverture)",
      "Visite des ateliers de Claude Monet",
      "Bal masqué dans un hôtel particulier du Faubourg Saint-Germain"
    ],
    dur: "7 jours", grp: "2–6 voyageurs", lvl: "Facile",
    video: "assets/videos/video-paris.mp4",
    programme: [
      { day: "Jour 1", desc: "Arrivée au Grand Hôtel, ajustement de votre garde-robe par les stylistes de la maison Worth" },
      { day: "Jour 2", desc: "Accès privé à l'Exposition universelle — Galerie des Machines et pavillons internationaux" },
      { day: "Jour 3", desc: "Inauguration VIP de la Tour Eiffel, déjeuner au deuxième étage avec vue sur le Champ-de-Mars" },
      { day: "Jour 4", desc: "Dîner au Café Anglais, puis soirée à l'Opéra Garnier — loge centrale" },
      { day: "Jour 5", desc: "Escapade à Giverny, visite privée des ateliers de Claude Monet" },
      { day: "Jour 6", desc: "Bal masqué dans un hôtel particulier du Faubourg Saint-Germain" },
      { day: "Jour 7", desc: "Petit-déjeuner chez Ladurée, retour chronométrique depuis Lausanne" }
    ],
    inclusions: [
      "Capsule chronométrique privée",
      "Garde-robe d'époque sur mesure",
      "Interprète & guide historien",
      "Logement hôtel particulier du VIIIe",
      "Calèches avec cocher dédié",
      "Médecin contemporain discret",
      "Documents d'identité d'époque",
      "Assurance chronométrique totale"
    ],
    climate: "Tempéré — 18 à 22°C en juin",
    language: "Français (interprète fourni)",
    currency: "Franc-or (2 000 ₣ fournis)"
  },
  florence: {
    era: "1504 · Renaissance · Florence",
    title: "Florence, <em>berceau</em> de la Renaissance",
    desc: "Dix jours sous le soleil toscan au moment précis où l'Histoire de l'art bascule. Vous serez logé dans un palazzo Medici, en costume d'époque, invité de marchands et d'artisans que la postérité n'a pas oubliés.",
    h: [
      "Visite privée de l'atelier de Leonardo da Vinci",
      "Observation de Michel-Ange sculptant le David",
      "Dîner chez les Medici au Palazzo Vecchio",
      "Matinée au marché du Ponte Vecchio",
      "Assistance à une leçon d'anatomie de Leonardo"
    ],
    dur: "10 jours", grp: "2–4 voyageurs", lvl: "Modéré",
    video: "assets/videos/video-florence.mp4",
    programme: [
      { day: "Jour 1", desc: "Arrivée au Palazzo Medici-Riccardi, initiation protocolaire et essayage de vos habits Renaissance" },
      { day: "Jour 2", desc: "Visite privée de l'atelier de Leonardo da Vinci — études anatomiques en cours" },
      { day: "Jour 3", desc: "Observation de Michel-Ange sculptant le David dans son atelier de la Via dei Servi" },
      { day: "Jour 4", desc: "Matinée au Ponte Vecchio, rencontre discrète avec les marchands Medici" },
      { day: "Jour 5", desc: "Ascension du Duomo de Brunelleschi, vue sur la ville qui invente la perspective" },
      { day: "Jour 6", desc: "Assistance à une leçon d'anatomie publique de Leonardo" },
      { day: "Jour 7", desc: "Dîner privé au Palazzo Vecchio, invités de Piero Soderini" },
      { day: "Jour 8", desc: "Excursion à Fiesole, oliveraies et villa Medici des collines" },
      { day: "Jour 9", desc: "Visite des fresques du couvent San Marco, rencontre avec Fra Bartolomeo" },
      { day: "Jour 10", desc: "Retour chronométrique — départ depuis la chambre de Lausanne" }
    ],
    inclusions: [
      "Capsule chronométrique privée",
      "Garde-robe Renaissance sur mesure",
      "Guide historien de l'art",
      "Logement palazzo Medici",
      "Escorte palefreniers & interprète",
      "Médecin contemporain discret",
      "Documents d'époque (lettres de passage)",
      "Assurance chronométrique totale"
    ],
    climate: "Méditerranéen — 26 à 30°C en été",
    language: "Italien toscan (interprète fourni)",
    currency: "Florin-or (150 ƒ fournis)"
  },
  prehistoire: {
    era: "−65 000 000 · Crétacé · Montana actuel",
    title: "L'ère des <em>dinosaures</em>",
    desc: "Cinq jours d'immersion totale dans la dernière décennie du Crétacé. Camp blindé, escorte armée, silence absolu. Vous observerez le dernier monde avant l'astéroïde — un safari photographique hors du commun.",
    h: [
      "Observation de troupeaux d'Edmontosaures au lever du jour",
      "Survol d'une colonie de Quetzalcoatlus",
      "Nuit en capsule vitrée face à la plaine",
      "Expédition paléo-botanique encadrée",
      "Clôture : observation du ciel pré-impact"
    ],
    dur: "5 jours", grp: "4 voyageurs max", lvl: "Expert",
    video: "assets/videos/video-prehistorique.mp4",
    programme: [
      { day: "Jour 1", desc: "Arrivée au camp blindé, briefing sécurité complet et équipement par l'escorte armée" },
      { day: "Jour 2", desc: "Observation à l'aube de troupeaux d'Edmontosaures depuis le mirador vitré" },
      { day: "Jour 3", desc: "Survol en capsule silencieuse d'une colonie de Quetzalcoatlus au-dessus de la plaine" },
      { day: "Jour 4", desc: "Expédition paléo-botanique encadrée — fougères arborescentes et magnolias primitifs" },
      { day: "Jour 5", desc: "Observation du ciel pré-impact, retour chronométrique d'urgence avant perturbation" }
    ],
    inclusions: [
      "Capsule chronométrique blindée",
      "Escorte armée (deux agents)",
      "Équipement de survie complet",
      "Capsule vitrée pour la nuit",
      "Rations alimentaires stériles",
      "Médecin urgentiste spécialisé",
      "Protocole de retour immédiat (14 min)",
      "Assurance chronométrique maximale"
    ],
    climate: "Tropical humide — 30 à 34°C",
    language: "Silence absolu requis",
    currency: "Néant (zéro contact exogène)"
  }
};
const modal = document.getElementById('modal');
function openModal(key) {
  const d = destinationsData[key];
  document.getElementById('modalEra').textContent = d.era;
  document.getElementById('modalTitle').innerHTML = d.title;
  document.getElementById('modalDesc').textContent = d.desc;
  document.getElementById('modalHighlights').innerHTML = d.h.map(x => `<li>${x}</li>`).join('');
  document.getElementById('modalDur').textContent = d.dur;
  document.getElementById('modalGrp').textContent = d.grp;
  document.getElementById('modalLvl').textContent = d.lvl;
  document.getElementById('modalProgramme').innerHTML = d.programme
    .map(p => `<li><span class="day">${p.day}</span><span class="desc-day">${p.desc}</span></li>`).join('');
  document.getElementById('modalInclusions').innerHTML = d.inclusions
    .map(i => `<li>${i}</li>`).join('');
  document.getElementById('modalClimate').textContent = d.climate;
  document.getElementById('modalLang').textContent = d.language;
  document.getElementById('modalCurrency').textContent = d.currency;
  const video = document.getElementById('modalVideo');
  video.src = d.video;
  video.load();
  modal.classList.add('open');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const video = document.getElementById('modalVideo');
  video.pause();
  modal.classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('.dest-card').forEach(c => c.addEventListener('click', () => openModal(c.dataset.dest)));
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
document.getElementById('modalBook').addEventListener('click', closeModal);

/* ───── CARD 3D TILT ───── */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.dest-card').forEach(card => {
    const MAX = 8;
    let raf = null;
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `translateY(-8px) rotateX(${-y * MAX}deg) rotateY(${x * MAX}deg)`;
      });
    });
    card.addEventListener('mouseleave', () => {
      if (raf) cancelAnimationFrame(raf);
      card.style.transform = '';
    });
  });
}

/* ───── FAQ ───── */
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => q.parentElement.classList.toggle('open'));
});
