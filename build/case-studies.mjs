/**
 * Home "Our work" — case-study carousel.
 *
 * Content lives here as data; build.mjs replaces the placeholder
 * <!--case-carousel--> in content/<locale>/home.html with renderCaseCarousel().
 * Behaviour: website/js/carousel.js. Styles: "Home: Our work" in components.css.
 *
 * Only real, documented content: case 01 from the references page, cases
 * 02–04 strictly from customer reviews quoted on the previous website
 * (claim C48: reviewer consent / source check before launch).
 */

const icon = (d) =>
  `<span class="case-row__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">${d}</svg></span>`;

const ROW_ICONS = {
  problem: icon('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
  solution: icon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  result: icon('<path d="M4 20V14M10 20V9M16 20V4M2 20h20"/>'),
};

const ARROW = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;

/* --- Data ------------------------------------------------------------------ */

const IMAGES = {
  trumpf: { src: "/assets/images/trumpf/trumpf-machine.webp", width: 1280, height: 577 },
  fo3015: { src: "/assets/images/md/case-amada-fo-3015-retrofit.webp", width: 900, height: 599 },
  quattro: { src: "/assets/images/md/case-amada-quattro-engineer.webp", width: 900, height: 599 },
  onsite: { src: "/assets/images/md/company-service-engineer.webp", width: 900, height: 676 },
  maxSource: { src: "/assets/images/md/gallery-r8.webp", width: 640, height: 853 },
};

export const CASE_STUDIES = {
  en: {
    label: "Case studies",
    rowLabels: { problem: "Problem", solution: "Solution", result: "Result" },
    slideLabel: (n, total) => `${n} of ${total}`,
    prev: "Previous case study",
    next: "Next case study",
    pause: "Pause",
    play: "Play",
    status: (n, total) => `Case study ${n} of ${total}`,
    sourceNote: (name) => `Based on a customer review by ${name}.`,
    cases: [
      {
        image: { ...IMAGES.trumpf, alt: "TRUMPF laser cutting machine with cutting head over the cutting table after the retrofit" },
        category: "Retrofit",
        metadata: "TRUMPF · TruFlow 6000 CO₂ → fiber laser source · Siemens drives",
        title: "TRUMPF CO₂ machine converted to a fiber laser",
        href: "/en/services/co2-to-fiber-laser-retrofit/#retrofits",
        problem: "TRUMPF cutting machine running on a TruFlow 6000 CO₂ resonator.",
        solution: "Fiber laser source and chiller installed; control cabinet adapted to the existing Siemens drives and AS-i safety.",
        result: 'Cutting tests on the retrofitted machine. <span data-claim="C64">Figures are verified before publication.</span>',
      },
      {
        image: { ...IMAGES.fo3015, alt: "AMADA FO 3015 labelled Retrofitted by Laser Experts India after conversion to fiber laser" },
        category: "Retrofit",
        metadata: "AMADA FO 3015 · FANUC C4000 → fiber laser source · FANUC 160i-L",
        title: "From CO₂ resonator to fiber laser source – keeping the existing mechanics and control",
        href: "/en/references/#amada-fo-3015",
        problem: "Maintenance-intensive CO₂ resonator on a mechanically sound machine.",
        solution: "Fiber laser source and autofocus cutting head, integrated with the FANUC control.",
        result: 'Cutting stainless steel, mild steel and reflective metals. <span data-claim="C07">Figures are verified before publication.</span>',
      },
      {
        image: { ...IMAGES.quattro, alt: "Laser Experts engineer beside an AMADA laser cutting machine" },
        category: "Service",
        metadata: "AMADA · display screen",
        title: "AMADA machine back in operation after a display fault",
        problem: "Display screen fault on an AMADA machine.",
        solution: "Our engineer located the fault and installed a new display screen.",
        result: "All axes move correctly – the machine is running well again.",
        source: "Sakthivel M.",
      },
      {
        image: { ...IMAGES.onsite, alt: "Laser Experts engineer on site at the control panel of a customer machine" },
        category: "Field service",
        metadata: "Laser welding machine · on-site call-out",
        title: "Fast call-out for a laser welding fault",
        problem: "Fault on a laser welding machine.",
        solution: "The technician came on site quickly after the call and also checked the machine beyond the reported fault.",
        result: "Good quality workmanship, as confirmed by the customer.",
        source: "Karthik B.",
      },
      {
        image: { ...IMAGES.maxSource, alt: "Engineer working on an open MAX fiber laser source" },
        category: "Laser source repair",
        metadata: "MAX fiber laser sources · 6 kW and 1.5 kW",
        title: "Two MAX fiber laser sources repaired",
        problem: "Defective MAX fiber laser sources, 6 kW and 1.5 kW.",
        solution: "Repair of both sources.",
        result: "Both sources repaired – the customer highlights the know-how of the team.",
        source: "Gayathri K.",
      },
    ],
  },
  de: {
    label: "Fallbeispiele",
    rowLabels: { problem: "Problem", solution: "Lösung", result: "Ergebnis" },
    slideLabel: (n, total) => `${n} von ${total}`,
    prev: "Vorheriges Fallbeispiel",
    next: "Nächstes Fallbeispiel",
    pause: "Pause",
    play: "Abspielen",
    status: (n, total) => `Fallbeispiel ${n} von ${total}`,
    sourceNote: (name) => `Nach einer Kundenbewertung von ${name} (Original auf Englisch).`,
    cases: [
      {
        image: { ...IMAGES.trumpf, alt: "TRUMPF-Laserschneidanlage mit Schneidkopf über dem Schneidtisch nach dem Retrofit" },
        category: "Retrofit",
        metadata: "TRUMPF · TruFlow 6000 CO₂ → Faserlaserquelle · Siemens-Antriebe",
        title: "TRUMPF-CO₂-Anlage auf Faserlaser umgerüstet",
        href: "/dienstleistungen/co2-zu-faserlaser-retrofit/#retrofits",
        problem: "TRUMPF-Schneidanlage mit TruFlow-6000-CO₂-Resonator.",
        solution: "Faserlaserquelle und Chiller eingebaut; Schaltschrank an die vorhandenen Siemens-Antriebe und die AS-i-Sicherheit angepasst.",
        result: 'Schneidtests an der umgerüsteten Anlage. <span data-claim="C64">Kennwerte werden vor Veröffentlichung verifiziert.</span>',
      },
      {
        image: { ...IMAGES.fo3015, alt: "AMADA FO 3015 mit Aufschrift Retrofitted by Laser Experts India nach dem Umbau auf Faserlaser" },
        category: "Retrofit",
        metadata: "AMADA FO 3015 · FANUC C4000 → Faserlaserquelle · FANUC 160i-L",
        title: "Vom CO₂-Resonator zur Faser&shy;laser&shy;quelle – bei vorhandener Mechanik und Steuerung",
        href: "/referenzen/#amada-fo-3015",
        problem: "Wartungsintensiver CO₂-Resonator bei mechanisch gut erhaltener Maschine.",
        solution: "Faserlaserquelle und Autofokus-Schneidkopf, Anbindung an die FANUC-Steuerung.",
        result: 'Schneiden von Edelstahl, Baustahl und reflektierenden Metallen. <span data-claim="C07">Kennwerte werden vor Veröffentlichung verifiziert.</span>',
      },
      {
        image: { ...IMAGES.quattro, alt: "Techniker von Laser Experts neben einer AMADA Laserschneidanlage" },
        category: "Service",
        metadata: "AMADA · Bildschirm",
        title: "AMADA-Anlage nach Bildschirmstörung wieder in Betrieb",
        problem: "Störung am Bildschirm einer AMADA-Anlage.",
        solution: "Unser Techniker hat den Fehler gefunden und einen neuen Bildschirm eingebaut.",
        result: "Alle Achsen bewegen sich korrekt – die Anlage läuft wieder gut.",
        source: "Sakthivel M.",
      },
      {
        image: { ...IMAGES.onsite, alt: "Techniker von Laser Experts vor Ort am Bedienpult einer Kundenanlage" },
        category: "Feldservice",
        metadata: "Laserschweißanlage · Einsatz vor Ort",
        title: "Schneller Einsatz bei einer Störung an der Laserschweißanlage",
        problem: "Störung an einer Laserschweißanlage.",
        solution: "Der Techniker war nach dem Anruf schnell vor Ort und hat die Anlage auch über die gemeldete Störung hinaus geprüft.",
        result: "Gute Arbeitsqualität, wie der Kunde bestätigt.",
        source: "Karthik B.",
      },
      {
        image: { ...IMAGES.maxSource, alt: "Techniker arbeitet an einer geöffneten MAX-Faserlaserquelle" },
        category: "Laserquellen-Reparatur",
        metadata: "MAX-Faserlaserquellen · 6 kW und 1,5 kW",
        title: "Zwei MAX-Faserlaserquellen repariert",
        problem: "Defekte MAX-Faserlaserquellen mit 6 kW und 1,5 kW.",
        solution: "Reparatur beider Quellen.",
        result: "Beide Quellen repariert – der Kunde hebt das Fachwissen des Teams hervor.",
        source: "Gayathri K.",
      },
    ],
  },
};

/* --- Components -------------------------------------------------------------- */

const pad = (n) => String(n).padStart(2, "0");

function CaseStudyImage(c) {
  const { src, width, height, alt } = c.image;
  return `<figure class="case-slide__media">
              <img src="${src}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">
              <span class="tag">${c.category}</span>
            </figure>`;
}

function CaseStudyDetails(c, t) {
  return ["problem", "solution", "result"]
    .map((key) => `                <div class="case-row">${ROW_ICONS[key]}<dt>${t.rowLabels[key]}</dt><dd>${c[key]}</dd></div>`)
    .join("\n");
}

function CaseStudyContent(c, t) {
  const title = c.href ? `<a href="${c.href}">${c.title}</a>` : c.title;
  const source = c.source ? `\n              <p class="case-slide__source" data-claim="C48">${t.sourceNote(c.source)}</p>` : "";
  return `<div class="case-slide__body">
              <p class="case-slide__meta">${c.metadata}</p>
              <h3 class="case-slide__title">${title}</h3>
              <dl class="case-rows">
${CaseStudyDetails(c, t)}
              </dl>${source}
            </div>`;
}

function CaseStudySlide(c, index, t) {
  const total = t.cases.length;
  return `          <article class="case-slide${index === 0 ? " is-active" : ""}" id="case-slide-${index + 1}" role="group" aria-roledescription="slide" aria-label="${t.slideLabel(index + 1, total)}"${index ? " hidden" : ""}>
            ${CaseStudyImage(c)}
            ${CaseStudyContent(c, t)}
          </article>`;
}

function CarouselNavigation(t) {
  const total = t.cases.length;
  const ids = t.cases.map((_, i) => `case-slide-${i + 1}`).join(" ");
  return `<div class="case-carousel__nav" data-carousel-nav hidden>
            <button class="case-carousel__btn" type="button" data-carousel-prev aria-controls="${ids}" aria-label="${t.prev}">${ARROW("M19 12H5M11 6l-6 6 6 6")}</button>
            ${CarouselProgress(total)}
            <button class="case-carousel__btn" type="button" data-carousel-next aria-controls="${ids}" aria-label="${t.next}">${ARROW("M5 12h14M13 6l6 6-6 6")}</button>
            <button class="case-carousel__pause" type="button" data-carousel-toggle aria-pressed="false" data-label-pause="${t.pause}" data-label-play="${t.play}"><span class="case-carousel__pause-icon" aria-hidden="true"></span><span class="visually-hidden" data-carousel-toggle-label>${t.pause}</span></button>
            <p class="visually-hidden" aria-live="polite" data-carousel-status></p>
          </div>`;
}

function CarouselProgress(total) {
  return `<div class="case-carousel__progress" aria-hidden="true">
              <span class="case-carousel__num" data-carousel-current>01</span>
              <span class="case-carousel__bar"><span data-carousel-bar></span></span>
              <span class="case-carousel__num case-carousel__num--total">${pad(total)}</span>
            </div>`;
}

export function renderCaseCarousel(locale) {
  const t = CASE_STUDIES[locale];
  if (!t) throw new Error(`No case studies for locale "${locale}"`);
  const slides = t.cases.map((c, i) => CaseStudySlide(c, i, t)).join("\n");
  return `<div class="case-carousel" role="region" aria-roledescription="carousel" aria-label="${t.label}" data-carousel data-autoplay="6000" data-status-template="${t.status("{n}", "{total}")}" data-reveal>
          <div class="case-carousel__viewport">
            <div class="case-carousel__track">
${slides}
            </div>
            ${CarouselNavigation(t)}
          </div>
        </div>`;
}
