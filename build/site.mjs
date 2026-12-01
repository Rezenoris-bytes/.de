/**
 * Site configuration: domain, navigation, footer and UI strings per locale.
 * Navigation mirrors the information architecture of laserxprts.com
 * (Home · About · Field Service · Fiber Laser Source · Remanufacturing · Spares).
 */

export const ORIGIN = "https://laserexprts.de";
export const DEFAULT_LOCALE = "de";
export const SHOP_URL = "https://shop.laserxprts.com";
export const EMAIL = "contact@laserexprts.de";
export const PHONE = { href: "tel:+4915126077155", label: "+49 1512 6077155" };

export const LOCALES = {
  de: {
    htmlLang: "de",
    hreflang: "de-DE",
    ogLocale: "de_DE",
    skip: "Zum Inhalt springen",
    homeLabel: "Laser Experts – Startseite",
    menu: "Menü",
    mainNav: "Hauptnavigation",
    chooseLang: "Sprache wählen",
    breadcrumbLabel: "Brotkrumen",
    home: "Startseite",
    cta: { label: "Kontakt aufnehmen", href: "/kontakt/#anfrage" },
    utility: {
      note: "EuroBLECH 2026 · Hannover · 20.–23. Oktober · Halle 12, Stand 26",
      links: [],
    },
    nav: [
      { label: "Retrofit", href: "/dienstleistungen/co2-zu-faserlaser-retrofit/", promo: true },
      { label: "Faserlaserquellen", href: "/dienstleistungen/laserquellen-reparatur/", promo: true },
      {
        label: "Leistungen",
        id: "leistungen",
        activePrefix: "/dienstleistungen/",
        // Two-column card in the header: rows read left → right
        items: [
          { label: "Feldservice", href: "/dienstleistungen/feldservice/", icon: "engineer", desc: "Diagnose, Reparatur und Kalibrierung vor Ort." },
          { label: "Wartung", href: "/dienstleistungen/wartung-instandhaltung/", icon: "wrench", desc: "Vorbeugende Wartung und Störungsbehebung." },
          { label: "Laserquellen", href: "/dienstleistungen/laserquellen-reparatur/", icon: "laser", desc: "Reparatur und Austausch von Faserlaserquellen." },
          { label: "Ersatzteile", href: SHOP_URL, external: true, icon: "gear", desc: "Linsen, Düsen und Schutzgläser im Shop." },
          { label: "Remanufacturing", href: "/dienstleistungen/remanufacturing/", icon: "box", desc: "Überholung von Turbogebläsen, Pumpen und Optik." },
          { label: "Beratung", href: "/dienstleistungen/gebrauchtmaschinen-beratung/", icon: "chat", desc: "Beratung vor dem Kauf einer Gebrauchtmaschine." },
        ],
        footer: { label: "Alle Leistungen ansehen", href: "/dienstleistungen/" },
      },
      {
        label: "Unternehmen",
        id: "unternehmen",
        items: [
          { label: "Über uns", href: "/unternehmen/" },
          { label: "Galerie", href: "/referenzen/galerie/" },
          { label: "FAQ", href: "/faq/" },
        ],
      },
      { label: "Kontakt", href: "/kontakt/" },
    ],
    footer: {
      about: "Service, Reparatur, Retrofit und Modernisierung für industrielle CO₂- und Faserlaser-Schneidanlagen.",
      columns: [
        {
          title: "Leistungen",
          links: [
            ["Feldservice", "/dienstleistungen/feldservice/"],
            ["CO₂-zu-Faserlaser-Retrofit", "/dienstleistungen/co2-zu-faserlaser-retrofit/"],
            ["Faserlaser-Upgrade", "/dienstleistungen/faserlaser-upgrade/"],
            ["Schneidkopf-Reparatur", "/dienstleistungen/laserschneidkopf-reparatur/"],
            ["Wartung & Servicevertrag", "/dienstleistungen/wartung-instandhaltung/"],
            ["Laser-Chiller-Service", "/dienstleistungen/laser-chiller-service/"],
            ["Laserschweißgeräte", "/dienstleistungen/laserschweissgeraete-service/"],
            ["Alle Leistungen", "/dienstleistungen/"],
          ],
        },
        {
          title: "Laserquellen & Baugruppen",
          links: [
            ["Laserquellen-Reparatur", "/dienstleistungen/laserquellen-reparatur/"],
            ["IPG · MAX · Raycus", "/dienstleistungen/laserquellen-reparatur/#hersteller"],
            ["Remanufacturing", "/dienstleistungen/remanufacturing/"],
            ["Turbogebläse", "/dienstleistungen/remanufacturing/turbogeblaese/"],
            ["FANUC-Vakuumpumpe", "/dienstleistungen/remanufacturing/fanuc-vakuumpumpe/"],
            ["Ersatzteile (Shop)", SHOP_URL],
          ],
        },
        {
          title: "Unternehmen",
          links: [
            ["Über Laser Experts", "/unternehmen/"],
            ["Referenzen", "/referenzen/"],
            ["Galerie", "/referenzen/galerie/"],
            ["FAQ", "/faq/"],
            ["Karriere", "/karriere/"],
            ["Kontakt", "/kontakt/"],
            ["Laser Experts International", "https://www.laserxprts.com/"],
          ],
        },
      ],
      contactTitle: "Kontakt",
      legal: [
        ["Impressum", "/impressum/"],
        ["Datenschutz", "/datenschutz/"],
        ["Cookie-Richtlinie", "/cookie-richtlinie/"],
      ],
      cookieSettings: "Cookie-Einstellungen",
    },
  },

  en: {
    htmlLang: "en",
    hreflang: "en",
    ogLocale: "en_GB",
    skip: "Skip to content",
    homeLabel: "Laser Experts – home",
    menu: "Menu",
    mainNav: "Main navigation",
    chooseLang: "Choose language",
    breadcrumbLabel: "Breadcrumb",
    home: "Home",
    cta: { label: "Get in touch", href: "/en/contact/#enquiry" },
    utility: {
      note: "EuroBLECH 2026 · Hanover · 20–23 October · Hall 12, Stand 26",
      links: [],
    },
    nav: [
      { label: "Retrofit", href: "/en/services/co2-to-fiber-laser-retrofit/", promo: true },
      { label: "Fiber Laser Source", href: "/en/services/laser-source-repair/", promo: true },
      {
        label: "Services",
        id: "services",
        activePrefix: "/en/services/",
        // Two-column card in the header: rows read left → right
        items: [
          { label: "Field Service", href: "/en/services/field-service/", icon: "engineer", desc: "On-site diagnosis, repair and calibration." },
          { label: "Maintenance", href: "/en/services/maintenance/", icon: "wrench", desc: "Preventive and breakdown maintenance." },
          { label: "Laser Sources", href: "/en/services/laser-source-repair/", icon: "laser", desc: "Repair and replacement of fiber laser sources." },
          { label: "Spare Parts", href: SHOP_URL, external: true, icon: "gear", desc: "Lenses, nozzles and protective windows in our shop." },
          { label: "Remanufacturing", href: "/en/services/remanufacturing/", icon: "box", desc: "Overhaul of turbo blowers, pumps and optics." },
          { label: "Consultation", href: "/en/services/pre-purchase-consultation/", icon: "chat", desc: "Advice before buying a used laser machine." },
        ],
        footer: { label: "View all services", href: "/en/services/" },
      },
      {
        label: "Company",
        id: "company",
        items: [
          { label: "About us", href: "/en/company/" },
          { label: "Gallery", href: "/en/references/gallery/" },
          { label: "FAQ", href: "/en/faq/" },
        ],
      },
      { label: "Contact", href: "/en/contact/" },
    ],
    footer: {
      about: "Service, repair, retrofit and modernisation for industrial CO₂ and fiber laser cutting machines.",
      columns: [
        {
          title: "Services",
          links: [
            ["Field service", "/en/services/field-service/"],
            ["CO₂-to-fiber retrofit", "/en/services/co2-to-fiber-laser-retrofit/"],
            ["Fiber laser upgrade", "/en/services/fiber-laser-upgrade/"],
            ["Cutting head repair", "/en/services/cutting-head-repair/"],
            ["Maintenance & contracts", "/en/services/maintenance/"],
            ["Laser chiller service", "/en/services/laser-chiller-service/"],
            ["Laser welding machines", "/en/services/laser-welding-machine-service/"],
            ["All services", "/en/services/"],
          ],
        },
        {
          title: "Sources & assemblies",
          links: [
            ["Laser source repair", "/en/services/laser-source-repair/"],
            ["IPG · MAX · Raycus", "/en/services/laser-source-repair/#manufacturers"],
            ["Remanufacturing", "/en/services/remanufacturing/"],
            ["Turbo blower", "/en/services/remanufacturing/turbo-blower/"],
            ["FANUC vacuum pump", "/en/services/remanufacturing/fanuc-vacuum-pump/"],
            ["Spare parts (shop)", SHOP_URL],
          ],
        },
        {
          title: "Company",
          links: [
            ["About Laser Experts", "/en/company/"],
            ["References", "/en/references/"],
            ["Gallery", "/en/references/gallery/"],
            ["FAQ", "/en/faq/"],
            ["Careers", "/en/careers/"],
            ["Contact", "/en/contact/"],
            ["Laser Experts International", "https://www.laserxprts.com/"],
          ],
        },
      ],
      contactTitle: "Contact",
      legal: [
        ["Legal notice", "/en/legal-notice/"],
        ["Privacy", "/en/privacy/"],
        ["Cookie policy", "/en/cookie-policy/"],
      ],
      cookieSettings: "Cookie settings",
    },
  },
};
