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
      links: [{ label: "Kontakt & Anfahrt", href: "/kontakt/" }],
    },
    nav: [
      { label: "Startseite", href: "/" },
      {
        label: "Unternehmen",
        id: "unternehmen",
        items: [
          { label: "Über Laser Experts", href: "/unternehmen/" },
          { label: "Referenzen", href: "/referenzen/" },
          { label: "Galerie", href: "/referenzen/galerie/" },
          { label: "Karriere", href: "/karriere/" },
          { label: "Kontakt", href: "/kontakt/" },
        ],
      },
      {
        label: "Feldservice",
        id: "feldservice",
        wide: true,
        items: [
          { label: "Feldservice im Überblick", href: "/dienstleistungen/feldservice/" },
          { label: "CO2-zu-Faserlaser-Retrofit", href: "/dienstleistungen/co2-zu-faserlaser-retrofit/" },
          { label: "Faserlaser-Upgrade", href: "/dienstleistungen/faserlaser-upgrade/" },
          { label: "Schneidkopf-Reparatur", href: "/dienstleistungen/laserschneidkopf-reparatur/" },
          { label: "Wartung & Instandhaltung", href: "/dienstleistungen/wartung-instandhaltung/" },
          { label: "Servicevertrag", href: "/dienstleistungen/servicevertrag/" },
          { label: "Laser-Chiller-Service", href: "/dienstleistungen/laser-chiller-service/" },
          { label: "Service für Laserschweißgeräte", href: "/dienstleistungen/laserschweissgeraete-service/" },
          { label: "Gebrauchtmaschinen-Beratung", href: "/dienstleistungen/gebrauchtmaschinen-beratung/" },
          { label: "Alle Leistungen", href: "/dienstleistungen/", all: true },
        ],
      },
      {
        label: "Laserquellen",
        id: "laserquellen",
        items: [
          { label: "Laserquellen-Reparatur", href: "/dienstleistungen/laserquellen-reparatur/" },
          { label: "IPG", href: "/dienstleistungen/laserquellen-reparatur/ipg/" },
          { label: "MAX", href: "/dienstleistungen/laserquellen-reparatur/max/" },
          { label: "Raycus", href: "/dienstleistungen/laserquellen-reparatur/raycus/" },
        ],
      },
      {
        label: "Remanufacturing",
        id: "remanufacturing",
        items: [
          { label: "Remanufacturing im Überblick", href: "/dienstleistungen/remanufacturing/" },
          { label: "Adaptive Optik", href: "/dienstleistungen/remanufacturing/adaptive-optik/" },
          { label: "FANUC-Vakuumpumpe", href: "/dienstleistungen/remanufacturing/fanuc-vakuumpumpe/" },
          { label: "Spiegel-Schadensanalyse", href: "/dienstleistungen/remanufacturing/spiegel-schadensanalyse/" },
          { label: "Turbogebläse", href: "/dienstleistungen/remanufacturing/turbogeblaese/" },
        ],
      },
      { label: "Ersatzteile", href: SHOP_URL, external: true },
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
      links: [{ label: "Contact", href: "/en/contact/" }],
    },
    nav: [
      { label: "Home", href: "/en/" },
      {
        label: "Company",
        id: "company",
        items: [
          { label: "About Laser Experts", href: "/en/company/" },
          { label: "References", href: "/en/references/" },
          { label: "Gallery", href: "/en/references/gallery/" },
          { label: "Careers", href: "/en/careers/" },
          { label: "Contact", href: "/en/contact/" },
        ],
      },
      {
        label: "Field Service",
        id: "field-service",
        wide: true,
        items: [
          { label: "Field service overview", href: "/en/services/field-service/" },
          { label: "CO2-to-fibre laser retrofit", href: "/en/services/co2-to-fiber-laser-retrofit/" },
          { label: "Fibre laser upgrade", href: "/en/services/fiber-laser-upgrade/" },
          { label: "Cutting head repair", href: "/en/services/cutting-head-repair/" },
          { label: "Maintenance", href: "/en/services/maintenance/" },
          { label: "Service contract", href: "/en/services/service-contract/" },
          { label: "Laser chiller service", href: "/en/services/laser-chiller-service/" },
          { label: "Laser welding machine service", href: "/en/services/laser-welding-machine-service/" },
          { label: "Pre-purchase consultation", href: "/en/services/pre-purchase-consultation/" },
          { label: "All services", href: "/en/services/", all: true },
        ],
      },
      {
        label: "Laser Sources",
        id: "laser-sources",
        items: [
          { label: "Laser source repair", href: "/en/services/laser-source-repair/" },
          { label: "IPG", href: "/en/services/laser-source-repair/ipg/" },
          { label: "MAX", href: "/en/services/laser-source-repair/max/" },
          { label: "Raycus", href: "/en/services/laser-source-repair/raycus/" },
        ],
      },
      {
        label: "Remanufacturing",
        id: "remanufacturing-en",
        items: [
          { label: "Remanufacturing overview", href: "/en/services/remanufacturing/" },
          { label: "Adaptive optics", href: "/en/services/remanufacturing/adaptive-optics/" },
          { label: "FANUC vacuum pump", href: "/en/services/remanufacturing/fanuc-vacuum-pump/" },
          { label: "Mirror failure analysis", href: "/en/services/remanufacturing/mirror-failure-analysis/" },
          { label: "Turbo blower", href: "/en/services/remanufacturing/turbo-blower/" },
        ],
      },
      { label: "Spare parts", href: SHOP_URL, external: true },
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
