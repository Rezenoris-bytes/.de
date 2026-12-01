/**
 * UI strings used by JavaScript behaviour.
 * Page content lives in the localized HTML; only strings that JS writes
 * into the DOM belong here. Add a locale by adding a key (e.g. "fr").
 */

const STRINGS = {
  de: {
    navOpen: "Menü",
    navClose: "Schließen",
    formRequired: "Bitte füllen Sie dieses Feld aus.",
    formEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    formPrivacy: "Bitte bestätigen Sie, dass Sie die Datenschutzhinweise gelesen haben.",
    formFixErrors: "Bitte prüfen Sie die markierten Felder.",
    formSending: "Ihre Anfrage wird gesendet …",
    formSuccess: "Vielen Dank. Ihre Anfrage ist bei uns eingegangen. Wir melden uns mit einer ersten technischen Einschätzung.",
    formRate: "Sie haben in kurzer Zeit mehrere Anfragen gesendet. Bitte versuchen Sie es später erneut oder schreiben Sie uns direkt per E-Mail.",
    formFailed: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.",
    formNotConnected: "Das Formular ist noch nicht an den Versand angebunden. Bitte schreiben Sie uns direkt per E-Mail – Ihre Eingaben wurden nicht übertragen.",
    compareLabel: "Vorher-Nachher-Vergleich verschieben",
    consentSaved: "Ihre Cookie-Einstellungen wurden gespeichert.",
    embedLoad: "Externen Inhalt laden",
    videoPause: "Video anhalten",
    videoPlay: "Video abspielen",
  },
  en: {
    navOpen: "Menu",
    navClose: "Close",
    formRequired: "Please fill in this field.",
    formEmail: "Please enter a valid email address.",
    formPrivacy: "Please confirm that you have read the privacy notice.",
    formFixErrors: "Please check the highlighted fields.",
    formSending: "Sending your enquiry …",
    formSuccess: "Thank you. We have received your enquiry and will get back to you with an initial technical assessment.",
    formRate: "You have sent several enquiries in a short time. Please try again later or email us directly.",
    formFailed: "Your enquiry could not be sent. Please try again or email us directly.",
    formNotConnected: "This form is not yet connected to a delivery service. Please email us directly – your entries have not been transmitted.",
    compareLabel: "Move before/after comparison",
    consentSaved: "Your cookie settings have been saved.",
    embedLoad: "Load external content",
    videoPause: "Pause video",
    videoPlay: "Play video",
  },
};

const FALLBACK = "de";

export function currentLocale() {
  const lang = (document.documentElement.lang || FALLBACK).slice(0, 2).toLowerCase();
  return STRINGS[lang] ? lang : FALLBACK;
}

export function t(key) {
  const table = STRINGS[currentLocale()];
  return table[key] ?? STRINGS[FALLBACK][key] ?? key;
}
