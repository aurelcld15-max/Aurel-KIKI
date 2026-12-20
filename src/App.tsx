import { useEffect } from "react";
import FrameBorder from "./components/FrameBorder";
import AgentRelay from "./components/AgentRelay";
import "./portfolio.css";
import "./reactbits.css";

/**
 * Portfolio Marc-Aurel KIKI
 * - Frame Border encadre uniquement le formulaire de contact.
 * - Agent Relay affiche les compétences avec de vraies icônes,
 *   à l'emplacement de l'ancien graphe "branches" (sous Compétences).
 */
const skillAgents = [
  { id: "html5", name: "HTML5", task: "Structure sémantique", color: "#e86a45", icon: <img src="/assets/icons/html5.svg" alt="" /> },
  { id: "css", name: "CSS3", task: "Styles & animations", color: "#4f8df7", icon: <img src="/assets/icons/css.svg" alt="" /> },
  { id: "php", name: "PHP", task: "Back-end & logique", color: "#7b7fb5", icon: <img src="/assets/icons/php.svg" alt="" /> },
  { id: "mariadb", name: "MariaDB", task: "Base de données", color: "#4f9a8a", icon: <img src="/assets/icons/mariadb.svg" alt="" /> },
  { id: "vercel", name: "Vercel", task: "Déploiement", color: "#8fe3c2", icon: <img src="/assets/icons/vercel.svg" alt="" /> },
  { id: "git", name: "Git", task: "Versioning", color: "#f07a56", icon: <img src="/assets/icons/git.svg" alt="" /> },
];

export default function App() {
  useEffect(() => {
    // Initialise portfolio behaviours (scroll/laptop/theme/form reveal/etc.)
    // after React has mounted the DOM.
    import("./portfolio-behaviour.js");
  }, []);

  return (
    <>

  {/* ==================== HEADER ==================== */}
  <header className="site-header" id="site-header">
    <a className="brand" href="#top" aria-label="Marc-Aurel KIKI — accueil">
      <span className="brand-mark" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M12 2l1.8 4.7L18.5 8.5l-4.2 3.2 1.5 4.8L12 13.6 8.2 16.5l1.5-4.8L5.5 8.5l4.7-1.8L12 2Z" fill="currentColor" opacity=".9"/>
          <path d="M18.5 14.5l.9 2.3 2.4.9-2.1 1.6.7 2.4-1.9-1.4-1.9 1.4.7-2.4-2.1-1.6 2.4-.9.9-2.3Z" fill="currentColor" opacity=".55"/>
        </svg>
      </span>
      <span className="brand-name">Marc-Aurel <em className="brand-serif">Kiki</em></span>
    </a>
    <nav className="nav-actions" aria-label="Navigation principale">
      <button className="theme-toggle" id="theme-toggle" type="button" aria-label="Basculer en mode sombre" aria-pressed="false" title="Mode clair / sombre">
        <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77"/></svg>
        <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62Z"/></svg>
      </button>
      <a className="btn btn-ghost-light" href="https://github.com/aurelcld15-max" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>
        <span>GitHub</span>
      </a>
      <a className="btn btn-dark" href="#contact" aria-label="Me contacter">
        <span className="btn-label">Me contacter</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
      </a>
    </nav>
  </header>

  <main id="top">
    {/* ==================== HERO (laptop s'ouvre) ==================== */}
    <section className="stage-hero" id="hero-stage" aria-label="Introduction">
      <div className="stage-sticky">
        <div className="stage-canvas-wrap" aria-hidden="true">
          <canvas id="hero-canvas"></canvas>
          <div className="stage-glow"></div>
        </div>

        <div className="laptop-scene" aria-hidden="true">
          <div className="laptop" id="hero-laptop">
            <div className="laptop-screen">
              <div className="laptop-screen-back"></div>
              <div className="laptop-screen-face">
                <div className="screen-ui">
                  <div className="screen-bar">
                    <span className="screen-dot"></span><span className="screen-dot"></span><span className="screen-dot"></span>
                    <span className="screen-bar-title">portfolio — marc-aurel.dev</span>
                  </div>
                  <div className="screen-content">
                    <div className="screen-badge">Disponible pour un projet</div>
                    <div className="screen-hero-line">Marc-Aurel</div>
                    <div className="screen-hero-line screen-hero-serif">Kiki.</div>
                    <div className="screen-sub">Développeur Full-Stack</div>
                    <div className="screen-cards">
                      <div className="screen-card">
                        <span className="screen-card-label">Stack</span>
                        <span className="screen-card-val">PHP &middot; MariaDB &middot; CSS</span>
                      </div>
                      <div className="screen-card">
                        <span className="screen-card-label">Projets</span>
                        <span className="screen-card-val">3 en production</span>
                      </div>
                      <div className="screen-card">
                        <span className="screen-card-label">Basé à</span>
                        <span className="screen-card-val">Cotonou, Bénin</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="laptop-base">
              <div className="laptop-base-top">
                <div className="laptop-trackpad"></div>
              </div>
              <div className="laptop-base-front"></div>
            </div>
          </div>
          <div className="laptop-shadow" id="hero-laptop-shadow"></div>
        </div>

        <div className="hero-copy" id="hero-copy">
          <p className="eyebrow hero-anim">Développeur Full-Stack — Cotonou, Bénin</p>
          <h1 className="hero-title hero-anim">
            <span className="hero-title-line">Et si votre idée devenait</span>
            <span className="hero-title-line">un produit qui <span className="hero-accent-word">tient vraiment&nbsp;?</span></span>
          </h1>
          <p className="hero-lead hero-anim">Je suis Marc-Aurel KIKI. Je conçois des applications web complètes, de la base de données à l’interface — avec soin, clarté et du code fait pour durer.</p>
          <a className="btn btn-primary hero-anim" href="#projets" id="hero-cta">
            <span>Voir mes projets</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
          </a>
        </div>

        <div className="screen-wordmark" id="screen-wordmark" aria-hidden="true">
          <span>Aurel.</span>
        </div>
      </div>
    </section>

    {/* ==================== STACK MARQUEE ==================== */}
    <section className="logos section" aria-label="Technologies">
      <div className="container">
        <p className="logos-label">Les outils que je maîtrise au quotidien</p>
      </div>
      <div className="stack-marquee" aria-hidden="false">
        <ul className="stack-track">
          <li className="stack-logo"><img src="assets/icons/html5.svg" alt="HTML5" loading="lazy" /><span>HTML5</span></li>
          <li className="stack-logo"><img src="assets/icons/css.svg" alt="CSS3" loading="lazy" /><span>CSS3</span></li>
          <li className="stack-logo"><img src="assets/icons/php.svg" alt="PHP" loading="lazy" /><span>PHP</span></li>
          <li className="stack-logo"><img src="assets/icons/mariadb.svg" alt="MariaDB" loading="lazy" /><span>MariaDB</span></li>
          <li className="stack-logo"><img src="assets/icons/vercel.svg" alt="Vercel" loading="lazy" /><span>Vercel</span></li>
          <li className="stack-logo"><img src="assets/icons/git.svg" alt="Git" loading="lazy" /><span>Git</span></li>
          <li className="stack-logo" aria-hidden="true"><img src="assets/icons/html5.svg" alt="" loading="lazy" /><span>HTML5</span></li>
          <li className="stack-logo" aria-hidden="true"><img src="assets/icons/css.svg" alt="" loading="lazy" /><span>CSS3</span></li>
          <li className="stack-logo" aria-hidden="true"><img src="assets/icons/php.svg" alt="" loading="lazy" /><span>PHP</span></li>
          <li className="stack-logo" aria-hidden="true"><img src="assets/icons/mariadb.svg" alt="" loading="lazy" /><span>MariaDB</span></li>
          <li className="stack-logo" aria-hidden="true"><img src="assets/icons/vercel.svg" alt="" loading="lazy" /><span>Vercel</span></li>
          <li className="stack-logo" aria-hidden="true"><img src="assets/icons/git.svg" alt="" loading="lazy" /><span>Git</span></li>
        </ul>
      </div>
    </section>

    {/* ==================== À PROPOS ==================== */}
    <section className="features section" id="apropos" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow">À propos</p>
            <h2 className="section-title" id="about-title">Du code propre, <span className="serif-italic">des produits qui servent</span></h2>
          </div>
          <p className="section-lead">Basé entre Abomey-Calavi et Cotonou, je construis des produits numériques de bout en bout. Je préfère une solution claire qui dure à une mode qui passe.</p>
        </div>
        <div className="about-layout">
          <figure className="about-portrait reveal">
            <div className="about-portrait-frame">
              <img src="assets/images/Aurel-KIKI.jpg" alt="Portrait de Marc-Aurel KIKI" loading="lazy" />
            </div>
            <figcaption className="about-portrait-cap">
              <span className="about-name">Marc-Aurel KIKI</span>
              <span className="about-loc">Cotonou, Bénin</span>
            </figcaption>
          </figure>
          <div className="about-content reveal">
            <p className="about-text">Je suis en formation <strong>Systèmes Informatiques et Logiciels (SIL)</strong>. Je développe des applications web Full-Stack avec une architecture back-end propre et sécurisée : PHP, MariaDB et la stack web.</p>
            <p className="about-text">Ma méthode est simple : <em>observer d’abord, structurer ensuite, livrer enfin.</em> Chaque projet est pensé pour être lisible, maintenable et vraiment utile aux personnes qui l’utilisent.</p>
            <div className="about-pillars">
              <div className="pillar">
                <span className="pillar-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span>
                <div><p className="pillar-title">Back-end solide</p><p className="pillar-desc">PHP 8, MariaDB, API, authentification sécurisée.</p></div>
              </div>
              <div className="pillar">
                <span className="pillar-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg></span>
                <div><p className="pillar-title">Interfaces soignées</p><p className="pillar-desc">Des écrans clairs, rapides, agréables à utiliser.</p></div>
              </div>
              <div className="pillar">
                <span className="pillar-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="M19 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z"/></svg></span>
                <div><p className="pillar-title">Du sens avant tout</p><p className="pillar-desc">Comprendre le besoin réel avant d’écrire une ligne.</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ==================== PROJETS ==================== */}
    <section className="projects section section-tint" id="projets" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow">Projets sélectionnés</p>
            <h2 className="section-title" id="projects-title">Trois projets, <span className="serif-italic">trois terrains réels</span></h2>
          </div>
          <p className="section-lead">Du tourisme au e-commerce et à l’e-sport : des produits en production, pensés de la base de données jusqu’à l’interface.</p>
        </div>
        <div className="projects-grid">
          <article className="project-card reveal">
            <a className="project-media" href="https://favourterralab.site.je" target="_blank" rel="noopener noreferrer" aria-label="Visiter Favour Terra Lab (ouvre un nouvel onglet)">
              <div className="project-media-inner"><img src="assets/images/project-favour.svg" alt="Aperçu du site Favour Terra Lab" loading="lazy" /></div>
              <span className="project-visit">Visiter <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg></span>
            </a>
            <div className="project-body">
              <div className="project-meta"><span className="project-index">01</span><span className="project-type">Tourisme &amp; culture</span></div>
              <h3 className="project-name">Favour Terra Lab</h3>
              <p className="project-desc">Un laboratoire numérique dédié au tourisme, à la culture et aux territoires du Bénin : enquêtes, récits et patrimoines locaux.</p>
              <div className="project-tags"><span>PHP</span><span>MariaDB</span><span>Éditorial</span></div>
            </div>
          </article>
          <article className="project-card reveal">
            <a className="project-media" href="https://drl-creations.kesug.com" target="_blank" rel="noopener noreferrer" aria-label="Visiter DRL Créations (ouvre un nouvel onglet)">
              <div className="project-media-inner"><img src="assets/images/project-drl.jpg" alt="Aperçu du site DRL Créations" loading="lazy" /></div>
              <span className="project-visit">Visiter <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg></span>
            </a>
            <div className="project-body">
              <div className="project-meta"><span className="project-index">02</span><span className="project-type">E-commerce</span></div>
              <h3 className="project-name">DRL Créations</h3>
              <p className="project-desc">Une boutique e-commerce complète : catalogue, catégories, recherche, favoris et espace d’administration pour gérer les contenus.</p>
              <div className="project-tags"><span>PHP</span><span>MariaDB</span><span>Administration</span></div>
            </div>
          </article>
          <article className="project-card reveal">
            <a className="project-media" href="https://codm.gamer.free" target="_blank" rel="noopener noreferrer" aria-label="Visiter CODM Clan SK (ouvre un nouvel onglet)">
              <div className="project-media-inner"><img src="assets/images/project-codm.svg" alt="Aperçu du site CODM Clan SK" loading="lazy" /></div>
              <span className="project-visit">Visiter <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg></span>
            </a>
            <div className="project-body">
              <div className="project-meta"><span className="project-index">03</span><span className="project-type">E-sport &amp; communauté</span></div>
              <h3 className="project-name">CODM Clan SK</h3>
              <p className="project-desc">Plateforme de recrutement du clan SK : inscription, profils de joueurs et espaces d’échange pour une communauté active.</p>
              <div className="project-tags"><span>PHP</span><span>MariaDB</span><span>Communauté</span></div>
            </div>
          </article>
        </div>
      </div>
    </section>

    {/* ==================== EXPERTISE / COMPÉTENCES ==================== */}
    <section className="expertise section" id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow">Compétences</p>
            <h2 className="section-title" id="expertise-title">La bonne stack, <span className="serif-italic">au bon endroit</span></h2>
          </div>
          <p className="section-lead">Un socle maîtrisé, du front au back. Chaque outil est choisi pour le problème qu’il résout.</p>
        </div>

        <div className="expertise-layout">
          {/* Socle technique (Agent Relay) — à l'emplacement des branches */}
          <div className="expertise-relay reveal" aria-label="Socle technique">
            <p className="relay-kicker">Mon socle technique</p>
            <AgentRelay
              agents={skillAgents}
              defaultValue="php"
              label="Stack"
              width={360}
              spacing={12}
              duration={720}
              showTasks={true}
              colored={true}
            />
            <p className="flow-caption">Connecté à la même exigence : clarté, solidité, utilité.</p>
          </div>

          <div className="expertise-grid">
            <article className="expertise-card reveal">
              <div className="expertise-top"><span className="expertise-n">01</span><span className="expertise-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span></div>
              <h3>Front-end &amp; interfaces</h3>
              <p>Des interfaces soignées, responsives et vivantes, qui restent lisibles sur tous les écrans.</p>
              <div className="expertise-tags"><span>HTML5</span><span>CSS3</span></div>
            </article>
            <article className="expertise-card reveal">
              <div className="expertise-top"><span className="expertise-n">02</span><span className="expertise-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg></span></div>
              <h3>Back-end &amp; logique</h3>
              <p>Logique métier, authentification et espaces d’administration propres et sécurisés.</p>
              <div className="expertise-tags"><span>PHP 8</span></div>
            </article>
            <article className="expertise-card reveal">
              <div className="expertise-top"><span className="expertise-n">03</span><span className="expertise-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span></div>
              <h3>Données &amp; base</h3>
              <p>Modélisation relationnelle, requêtes efficaces et structure de données pensée pour tenir.</p>
              <div className="expertise-tags"><span>MariaDB</span></div>
            </article>
            <article className="expertise-card reveal">
              <div className="expertise-top"><span className="expertise-n">04</span><span className="expertise-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/></svg></span></div>
              <h3>Livraison &amp; suivi</h3>
              <p>Versioning, mise en ligne et un produit livré proprement, prêt à être utilisé et à évoluer.</p>
              <div className="expertise-tags"><span>Git</span><span>Vercel</span></div>
            </article>
          </div>
        </div>

      </div>
    </section>

    {/* ==================== PARCOURS ==================== */}
    <section className="proof section section-tint" id="parcours" aria-labelledby="proof-title">
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow">Parcours</p>
            <h2 className="section-title" id="proof-title">Formation, terrain, <span className="serif-italic">et la suite</span></h2>
          </div>
          <p className="section-lead">Apprendre en construisant : la théorie nourrit les projets, les projets affinent la pratique.</p>
        </div>
        <div className="testimonial-layout reveal">
          <figure className="testimonial-feature">
            <blockquote className="testimonial-quote">
              <span className="quote-mark" aria-hidden="true">“</span>
              <p>Je ne cherche pas à faire compliqué. Je cherche à faire juste : un produit clair, utile, que les gens comprennent et aiment utiliser.</p>
            </blockquote>
            <figcaption className="testimonial-person">
              <img className="person-avatar" src="assets/images/Aurel-KIKI.jpg" alt="Portrait de Marc-Aurel KIKI" loading="lazy" />
              <div className="person-meta">
                <span className="person-name">Marc-Aurel KIKI</span>
                <span className="person-role">Développeur Full-Stack · Bénin</span>
              </div>
            </figcaption>
          </figure>
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-year">2026</span>
              <div className="timeline-body">
                <p className="timeline-title">Systèmes Informatiques &amp; Logiciels</p>
                <p className="timeline-desc">Génie logiciel, bases de données, MariaDB, PHP et algorithmique.</p>
                <span className="timeline-tag">Formation</span>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-year">2026</span>
              <div className="timeline-body">
                <p className="timeline-title">Développeur Full-Stack freelance</p>
                <p className="timeline-desc">Applications PHP/MariaDB avec espaces d’administration et mise en production.</p>
                <span className="timeline-tag">Projets</span>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-year">En continu</span>
              <div className="timeline-body">
                <p className="timeline-title">Esprit d’équipe &amp; leadership</p>
                <p className="timeline-desc">Rigueur, coordination et gestion de communauté dans l’e-sport (CODM).</p>
                <span className="timeline-tag">Soft skills</span>
              </div>
            </div>
          </div>
        </div>
        <div className="stats-grid reveal">
          <div className="stat"><span className="stat-value">3+</span><span className="stat-label">projets livrés en production</span></div>
          <div className="stat"><span className="stat-value">6</span><span className="stat-label">technologies maîtrisées</span></div>
          <div className="stat"><span className="stat-value">100%</span><span className="stat-label">sur-mesure, adapté au besoin</span></div>
          <div className="stat"><span className="stat-value">&lt; 24h</span><span className="stat-label">pour répondre à un message</span></div>
        </div>
      </div>
    </section>

    {/* ==================== FERMETURE LAPTOP ==================== */}
    <section className="stage-close" id="closing" aria-label="Animation de fermeture">
      <div className="stage-sticky stage-sticky-close">
        <div className="stage-canvas-wrap" aria-hidden="true">
          <canvas id="close-canvas"></canvas>
          <div className="stage-glow stage-glow-close"></div>
        </div>

        <div className="laptop-scene laptop-scene-close" aria-hidden="true">
          <div className="laptop laptop-close" id="close-laptop">
            <div className="laptop-screen">
              <div className="laptop-screen-back">
                <div className="lid-logo">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2l1.8 4.7L18.5 8.5l-4.2 3.2 1.5 4.8L12 13.6 8.2 16.5l1.5-4.8L5.5 8.5l4.7-1.8L12 2Z" fill="currentColor" opacity=".9"/>
                  </svg>
                  <span>AK</span>
                </div>
              </div>
              <div className="laptop-screen-face">
                <div className="screen-ui screen-ui-close">
                  <div className="screen-bar">
                    <span className="screen-dot"></span><span className="screen-dot"></span><span className="screen-dot"></span>
                    <span className="screen-bar-title">merci — à bientôt</span>
                  </div>
                  <div className="screen-content screen-content-close">
                    <div className="screen-close-kicker">Fin de visite</div>
                    <div className="screen-hero-line screen-hero-line-sm">On en parle ?</div>
                    <div className="screen-hero-line screen-hero-line-sm screen-hero-serif">Écrivez-moi.</div>
                    <div className="screen-close-lines">
                      <span></span><span></span><span style={{width: '55%'}}></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="laptop-base">
              <div className="laptop-base-top">
                <div className="laptop-trackpad"></div>
              </div>
              <div className="laptop-base-front"></div>
            </div>
          </div>
          <div className="laptop-shadow" id="close-laptop-shadow"></div>
        </div>

        <div className="close-copy" id="close-copy">
          <p className="eyebrow eyebrow-light">La suite</p>
          <h2 className="close-title">Un projet en tête ? <span className="serif-italic serif-italic-light">Fermons l’écran, parlons-en.</span></h2>
          <p className="close-lead">Faites défiler pour fermer le laptop et accéder au formulaire de contact.</p>
        </div>
      </div>
    </section>

    {/* ==================== CONTACT (après la fermeture) ==================== */}
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="section-title" id="contact-title">Parlons de <span className="serif-italic">votre projet</span></h2>
          </div>
          <p className="section-lead">Décrivez votre besoin. Le formulaire prépare un message clair et l’ouvre directement sur WhatsApp pour qu’on démarre vite.</p>
        </div>

        <div className="contact-layout reveal">
          <div className="contact-aside">
            <p className="contact-aside-lead">Je suis disponible pour des projets web, des collaborations ou une mission freelance. Basé au Bénin, je travaille aussi à distance.</p>

            <div className="contact-cards">
              <a className="contact-card" href="https://wa.me/22961060160" target="_blank" rel="noopener noreferrer">
                <span className="contact-card-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></span>
                <span className="contact-card-body"><span className="contact-card-label">WhatsApp</span><span className="contact-card-value">+229 61 06 01 60</span></span>
                <span className="contact-card-arrow" aria-hidden="true">↗</span>
              </a>
              <a className="contact-card" href="https://discord.com/users/1500847195044184147" target="_blank" rel="noopener noreferrer">
                <span className="contact-card-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.32 4.37A19.8 19.8 0 0 0 15.42 2.86a.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.27 18.27 0 0 0-5.48 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.9 1.51.07.07 0 0 0-.03.03C.51 9.06-.35 13.62.07 18.12a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.22-2.01a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13c.13-.1.25-.19.37-.29a.08.08 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.07 0a.08.08 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.11c.36.71.77 1.38 1.22 2.01a.08.08 0 0 0 .09.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.2-.84-9.72-3.55-13.72a.06.06 0 0 0-.03-.03ZM8.02 15.38c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.22 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/></svg></span>
                <span className="contact-card-body"><span className="contact-card-label">Discord</span><span className="contact-card-value">art3mix15</span></span>
                <span className="contact-card-arrow" aria-hidden="true">↗</span>
              </a>
              <a className="contact-card" href="https://github.com/aurelcld15-max" target="_blank" rel="noopener noreferrer">
                <span className="contact-card-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg></span>
                <span className="contact-card-body"><span className="contact-card-label">GitHub</span><span className="contact-card-value">aurelcld15-max</span></span>
                <span className="contact-card-arrow" aria-hidden="true">↗</span>
              </a>
            </div>

          </div>

          
          {/* ==================== CONTACT FORM wrapped with Frame Border ==================== */}
          <FrameBorder className="contact-form-frame" color="#8fe3c2" glowColor="rgba(125,196,170,0.35)" duration={4.8} radius={18} borderWidth={2}>
            <form className="contact-form contact-form-inner" id="contact-form" noValidate>
              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="name">Nom</label>
                  <input className="field-input" id="name" name="name" type="text" autoComplete="name" placeholder="Votre nom" required />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="email">Email</label>
                  <input className="field-input" id="email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" required />
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="subject">Sujet</label>
                <input className="field-input" id="subject" name="subject" type="text" placeholder="De quoi s'agit-il ?" />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="message">Message</label>
                <textarea className="field-input field-textarea" id="message" name="message" rows={6} placeholder="Parlez-moi de votre projet, de votre idée..." required></textarea>
              </div>
              <div className="form-actions">
                <button className="btn btn-accent btn-submit magnetic" type="submit">
                  <span>Envoyer sur WhatsApp</span>
                  <svg className="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <p className="form-hint" id="form-hint">Le message s'ouvre directement dans WhatsApp.</p>
              </div>
            </form>
          </FrameBorder>

          <noscript><p className="form-hint">Écrivez-moi directement sur <a className="text-link" href="https://wa.me/22961060160" target="_blank" rel="noopener noreferrer">WhatsApp (+229 61 06 01 60)</a>.</p></noscript>
        </div>
      </div>
    </section>
  </main>

  {/* ==================== FOOTER ==================== */}
  <footer className="site-footer">
    <div className="container footer-inner">
      <div className="footer-brand">
        <div className="footer-brand-mark">
          <span className="brand-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l1.8 4.7L18.5 8.5l-4.2 3.2 1.5 4.8L12 13.6 8.2 16.5l1.5-4.8L5.5 8.5l4.7-1.8L12 2Z" fill="currentColor" opacity=".9"/>
            </svg>
          </span>
          <span className="footer-brand-name">Marc-Aurel Kiki</span>
        </div>
        <p className="footer-tagline">Développeur Full-Stack. Je construis des produits web clairs, utiles et durables.</p>
        <div className="footer-socials">
          <a className="social-link" href="https://github.com/aurelcld15-max" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>
          </a>
          <a className="social-link" href="https://wa.me/22961060160" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          </a>
          <a className="social-link" href="https://discord.com/users/1500847195044184147" target="_blank" rel="noopener noreferrer" aria-label="Discord">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37A19.8 19.8 0 0 0 15.42 2.86a.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.27 18.27 0 0 0-5.48 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.9 1.51.07.07 0 0 0-.03.03C.51 9.06-.35 13.62.07 18.12a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.22-2.01a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13c.13-.1.25-.19.37-.29a.08.08 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.07 0a.08.08 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.11c.36.71.77 1.38 1.22 2.01a.08.08 0 0 0 .09.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.2-.84-9.72-3.55-13.72a.06.06 0 0 0-.03-.03ZM8.02 15.38c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.22 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/></svg>
          </a>
        </div>
      </div>

      <div className="footer-cols">
        <div className="footer-col">
          <p className="footer-col-title">Navigation</p>
          <ul>
            <li><a href="#apropos">À propos</a></li>
            <li><a href="#projets">Projets</a></li>
            <li><a href="#expertise">Compétences</a></li>
            <li><a href="#parcours">Parcours</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <p className="footer-col-title">Projets</p>
          <ul>
            <li><a href="https://favourterralab.site.je" target="_blank" rel="noopener noreferrer">Favour Terra Lab</a></li>
            <li><a href="https://drl-creations.kesug.com" target="_blank" rel="noopener noreferrer">DRL Créations</a></li>
            <li><a href="https://codm.gamer.free" target="_blank" rel="noopener noreferrer">CODM Clan SK</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <p className="footer-col-title">Contact</p>
          <ul>
            <li><a href="https://wa.me/22961060160" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href="https://github.com/aurelcld15-max" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://discord.com/users/1500847195044184147" target="_blank" rel="noopener noreferrer">Discord</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <p className="footer-col-title">En ce moment</p>
          <ul>
            <li><span className="footer-plain">Étudiant SIL — Bénin</span></li>
            <li><span className="footer-plain">Disponible en freelance</span></li>
            <li><span className="footer-plain" id="local-time">Heure locale — Cotonou</span></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="container footer-bottom">
      <p>© 2026 Marc-Aurel KIKI. Conçu &amp; codé à Cotonou.</p>
      <p className="footer-credit">Tous droits réservés.</p>
    </div>
  </footer>

  <script src="assets/react-components/reactbits.bundle.js"></script>
  
    </>
  );
}
