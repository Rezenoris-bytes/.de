/**
 * Site configuration: domain, navigation, footer and UI strings per locale.
 * Navigation mirrors the information architecture of laserxprts.com
 * (Home · About · Field Service · Fiber Laser Source · Remanufacturing · Spares).
 */

export const ORIGIN = "https://TARGET-DOMAIN.de";
export const DEFAULT_LOCALE = "de";
export const SHOP_URL = "https://shop.laserxprts.com";
export const EMAIL = "business@laserxprts.com";
export const PHONE = { href: "tel:+918925842285", label: "+91 89258 42285" };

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
    cta: { label: "Technische Anfrage", href: "/kontakt/#anfrage" },
    utility: {
      note: "EuroBLECH 2026 · Hannover · 20.–23. Oktober · Halle 12, Stand 26",
      links: [],
    },
    nav: [
      {
        label: "Leistungen",
        id: "leistungen",
        activePrefix: "/dienstleistungen/",
        // Two-column card in the header: rows read left → right
        items: [
          { label: "Feldservice", href: "/dienstleistungen/feldservice/", icon: "engineer", desc: "Diagnose, Reparatur und Kalibrierung vor Ort.", children: [{ label: "CO2-zu-Faser-Retrofit", href: "/dienstleistungen/co2-zu-faserlaser-retrofit/" }, { label: "Faserlaser-Upgrade", href: "/dienstleistungen/faserlaser-upgrade/" }, { label: "Schneidkopf-Reparatur", href: "/dienstleistungen/laserschneidkopf-reparatur/" }, { label: "Laserschweißen", href: "/dienstleistungen/laserschweissgeraete-service/" }] },
          { label: "Wartung", href: "/dienstleistungen/wartung-instandhaltung/", icon: "wrench", desc: "Vorbeugende Wartung und Störungsbehebung.", children: [{ label: "Servicevertrag", href: "/dienstleistungen/servicevertrag/" }, { label: "Chiller-Service", href: "/dienstleistungen/laser-chiller-service/" }] },
          { label: "Laserquellen", href: "/dienstleistungen/laserquellen-reparatur/", icon: "laser", desc: "Reparatur und Austausch von Faserlaserquellen.", children: [{ label: "IPG", href: "/dienstleistungen/laserquellen-reparatur/ipg/" }, { label: "MAX", href: "/dienstleistungen/laserquellen-reparatur/max/" }, { label: "Raycus", href: "/dienstleistungen/laserquellen-reparatur/raycus/" }] },
          { label: "Ersatzteile", href: SHOP_URL, external: true, icon: "gear", desc: "Linsen, Düsen und Schutzgläser im Shop." },
          { label: "Remanufacturing", href: "/dienstleistungen/remanufacturing/", icon: "box", desc: "Überholung von Turbogebläsen, Pumpen und Optik.", children: [{ label: "Turbogebläse", href: "/dienstleistungen/remanufacturing/turbogeblaese/" }, { label: "Vakuumpumpe", href: "/dienstleistungen/remanufacturing/fanuc-vakuumpumpe/" }, { label: "Adaptive Optik", href: "/dienstleistungen/remanufacturing/adaptive-optik/" }, { label: "Spiegelanalyse", href: "/dienstleistungen/remanufacturing/spiegel-schadensanalyse/" }] },
          { label: "Beratung", href: "/dienstleistungen/gebrauchtmaschinen-beratung/", icon: "chat", desc: "Beratung vor dem Kauf einer Gebrauchtmaschine." },
        ],
        footer: { label: "Alle Leistungen ansehen", href: "/dienstleistungen/" },
      },
      { label: "Über uns", href: "/unternehmen/" },
      {
        label: "Unternehmen",
        id: "unternehmen",
        items: [
          { label: "Galerie", href: "/referenzen/galerie/" },
        ],
        footer: { label: "Kontakt aufnehmen", href: "/kontakt/" },
      },
      { label: "Kontakt", href: "/kontakt/" },
    ],
    footer: {
      about: "Service, Reparatur, Retrofit und Modernisierung für industrielle CO2- und Faserlaser-Schneidanlagen.",
      columns: [
        {
          title: "Leistungen",
          links: [
            ["Feldservice", "/dienstleistungen/feldservice/"],
            ["CO2-zu-Faserlaser-Retrofit", "/dienstleistungen/co2-zu-faserlaser-retrofit/"],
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
    cta: { label: "Technical enquiry", href: "/en/contact/#enquiry" },
    utility: {
      note: "EuroBLECH 2026 · Hanover · 20–23 October · Hall 12, Stand 26",
      links: [],
    },
    nav: [
      {
        label: "Services",
        id: "services",
        activePrefix: "/en/services/",
        // Two-column card in the header: rows read left → right
        items: [
          { label: "Field Service", href: "/en/services/field-service/", icon: "engineer", desc: "On-site diagnosis, repair and calibration.", children: [{ label: "CO2-to-fibre retrofit", href: "/en/services/co2-to-fiber-laser-retrofit/" }, { label: "Fibre laser upgrade", href: "/en/services/fiber-laser-upgrade/" }, { label: "Cutting head repair", href: "/en/services/cutting-head-repair/" }, { label: "Laser welding", href: "/en/services/laser-welding-machine-service/" }] },
          { label: "Maintenance", href: "/en/services/maintenance/", icon: "wrench", desc: "Preventive and breakdown maintenance.", children: [{ label: "Service contract", href: "/en/services/service-contract/" }, { label: "Chiller service", href: "/en/services/laser-chiller-service/" }] },
          { label: "Laser Sources", href: "/en/services/laser-source-repair/", icon: "laser", desc: "Repair and replacement of fibre laser sources.", children: [{ label: "IPG", href: "/en/services/laser-source-repair/ipg/" }, { label: "MAX", href: "/en/services/laser-source-repair/max/" }, { label: "Raycus", href: "/en/services/laser-source-repair/raycus/" }] },
          { label: "Spare Parts", href: SHOP_URL, external: true, icon: "gear", desc: "Lenses, nozzles and protective windows in our shop." },
          { label: "Remanufacturing", href: "/en/services/remanufacturing/", icon: "box", desc: "Overhaul of turbo blowers, pumps and optics.", children: [{ label: "Turbo blower", href: "/en/services/remanufacturing/turbo-blower/" }, { label: "Vacuum pump", href: "/en/services/remanufacturing/fanuc-vacuum-pump/" }, { label: "Adaptive optics", href: "/en/services/remanufacturing/adaptive-optics/" }, { label: "Mirror analysis", href: "/en/services/remanufacturing/mirror-failure-analysis/" }] },
          { label: "Consultation", href: "/en/services/pre-purchase-consultation/", icon: "chat", desc: "Advice before buying a used laser machine." },
        ],
        footer: { label: "View all services", href: "/en/services/" },
      },
      { label: "About", href: "/en/company/" },
      {
        label: "Company",
        id: "company",
        items: [
          { label: "Gallery", href: "/en/references/gallery/" },
        ],
        footer: { label: "Get in touch", href: "/en/contact/" },
      },
      { label: "Contact", href: "/en/contact/" },
    ],
    footer: {
      about: "Service, repair, retrofit and modernisation for industrial CO2 and fibre laser cutting machines.",
      columns: [
        {
          title: "Services",
          links: [
            ["Field service", "/en/services/field-service/"],
            ["CO2-to-fibre retrofit", "/en/services/co2-to-fiber-laser-retrofit/"],
            ["Fibre laser upgrade", "/en/services/fiber-laser-upgrade/"],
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
