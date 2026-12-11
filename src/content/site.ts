import type { StaticImageData } from "next/image";
import logo from "../../public/images/logo.png";
import hero from "../../public/images/gebaeudereinigung.jpg";
import loredana from "../../public/images/loredana.jpg";
import team from "../../public/images/team.jpg";
import anna from "../../public/images/anna.png";
import markus from "../../public/images/dr-markus.png";
import qualitaet from "../../public/images/qualitaet.png";
import termine from "../../public/images/termine.png";
import produkte from "../../public/images/produkte.png";
import practiceReception from "../../public/images/praxis-empfang-platzhalter.webp";
import neighborhood from "../../public/images/wohnstrasse-platzhalter.webp";

type CopyBlock = { title: string; text: string };
type Picture = { src: StaticImageData; alt: string };
type Testimonial = { quote: string; name: string; location: string; avatar?: Picture };
export type InquiryFieldName = "name" | "area" | "frequency" | "size" | "email" | "phone" | "notes";
type InquiryField = {
  name: InquiryFieldName;
  type: "text" | "email" | "tel" | "select" | "textarea";
  label: string;
  error: string;
  required: boolean;
  maxLength: number;
  autoComplete?: string;
};

const name = "ANJO Gebäudeservice";
const phone = "0177 1840199";
const email = "kontakt@lorasglanz.de";
const founder = "Loredana Radmanestean";
const owner = "Loredana Ionela Radmanestean";
const address = { locality: "Ober-Ramstadt", postalCode: "64372", country: "DE" };
const openingHours = {
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "08:00",
  closes: "18:00",
};
const area = ["Darmstadt (Stadtzentrum)", "Arheilgen", "Eberstadt", "Mörfelden-Walldorf"] as const;
const heroTitle = "Gebäudereinigung für Büros und Praxen in Darmstadt und Umgebung";
const heroText = "ANJO Gebäudeservice hält Ihre Räume sauber, pünktlich und nach Ihrem Zeitplan. Seit über 10 Jahren für Büros, Praxen und Haushalte.";
const links = {
  services: { id: "leistungen", label: "Leistungen" },
  prices: { id: "preise", label: "Preise" },
  about: { id: "ueber-uns", label: "Über uns" },
  contact: { id: "kontakt", label: "Kontakt" },
} as const;
const testimonials: readonly Testimonial[] = [
  {
    // TODO: Die Nennung von Lora's Glanz mit Loredana abstimmen.
    quote: "Ich bin so froh, dass ich Lora's Glanz gefunden habe! Das Team ist immer pünktlich, freundlich und hinterlässt meine Wohnung jedes Mal blitzsauber.",
    name: "Anna M.",
    location: "Darmstadt",
    avatar: { src: anna, alt: "" },
  },
  {
    quote: "Wir lassen unser Büro wöchentlich reinigen – und sind absolut zufrieden. Diskret, gründlich und immer flexibel bei Terminänderungen.",
    name: "Dr. Markus S.",
    location: "Praxisinhaber in Eberstadt",
    avatar: { src: markus, alt: "" },
  },
  {
    quote: "Nach dem ersten Probetermin war klar: Das bleibt nicht bei einmal. Super Service, einfache Kommunikation per WhatsApp – absolute Empfehlung!",
    name: "Lisa K.",
    location: "Weiterstadt",
  },
  {
    // TODO: Die Nennung von Lora's Glanz mit Loredana abstimmen.
    quote: "Wir haben lange nach einer zuverlässigen Reinigungskraft gesucht – und sind endlich fündig geworden. Lora's Glanz hält, was versprochen wird.",
    name: "Familie Becker",
    location: "Arheilgen",
  },
];

export const site = {
  name,
  brand: { wordmark: "ANJO", descriptor: "Gebäudeservice" },
  navigation: Object.values(links),
  labels: {
    routeLoading: "Seite wird geladen …",
    skipLoading: "Weiter zur Seite",
    skip: "Zum Inhalt",
    mainNav: "Hauptnavigation",
    menuOpen: "Menü",
    menuClose: "Schließen",
    mobileCall: "Jetzt anrufen",
    call: "Jetzt anrufen",
    email: "Oder E-Mail schreiben",
    back: "Zurück zur Startseite",
    backToTop: "Nach oben",
  },
  meta: {
    title: `Gebäudereinigung in Darmstadt | ${name}`,
    description: "Zuverlässige Reinigung für Büros, Praxen und Haushalte in Darmstadt und Umgebung. Jetzt ein kostenloses Angebot anfragen.",
    image: { url: "/images/link-vorschau.png", width: 1200, height: 630, alt: `${name} – Gebäudereinigung in Darmstadt` },
    icon: "/images/app-icon.png",
    locale: "de_DE",
  },
  logo,
  hero: {
    title: heroTitle,
    text: heroText,
    priceLink: "Preise ansehen",
    call: `Jetzt anrufen: ${phone}`,
    offer: "Kostenloses Angebot anfragen",
    image: { src: hero, alt: "Zwei Reinigungskräfte bei der Glasreinigung in einem Bürogebäude" } satisfies Picture,
    credit: { label: "Titelfoto: ravencrow BI / Pexels", href: "https://www.pexels.com/photo/janitors-cleaning-large-glass-doors-in-office-building-33357392/" },
  },
  trust: {
    label: "Ihre Vorteile",
    items: ["Über 10 Jahre Erfahrung", "Feste Preise ohne versteckte Kosten", "Kostenlose Besichtigung", "Versichert"],
  },
  services: {
    id: links.services.id,
    title: links.services.label,
    image: practiceReception,
    items: [
      { title: "Büro- & Praxisreinigung", text: "Wir reinigen außerhalb Ihrer Öffnungszeiten, diskret und hygienisch, abgestimmt auf Ihre Abläufe." },
      { title: "Haushaltsreinigung", text: "Gründliche Reinigung für Wohnungen und Häuser, regelmäßig oder nach Bedarf." },
      { title: "Individuelle Reinigung", text: "Einmaliger Einsatz oder ein besonderer Wunsch? Sagen Sie uns, was ansteht, und Sie bekommen ein passendes Angebot." },
    ] satisfies CopyBlock[],
  },
  why: {
    title: "Darauf können Sie sich verlassen",
    text: "Ob regelmäßig oder einmalig: faire Preise, pünktliche Termine und ein Team, das mitdenkt.",
    items: [
      "Reinigung nach Ihren Wünschen",
      "Klare Pauschalpreise ohne versteckte Kosten",
      "Umweltfreundliche Reinigungsmittel auf Wunsch",
      "Kostenloses Kennenlernen oder Besichtigung vor Ort",
    ],
    highlights: [
      { title: "Saubere Qualität", icon: { src: qualitaet, alt: "" } },
      { title: "Flexible Termine mit persönlichem Ansprechpartner", icon: { src: termine, alt: "" } },
      { title: "Sie entscheiden mit, welche Produkte wir nehmen", icon: { src: produkte, alt: "" } },
    ] satisfies { title: string; icon: Picture }[],
  },
  prices: {
    id: links.prices.id,
    title: links.prices.label,
    text: "Faire Preise, Sie zahlen nur, was Sie brauchen.",
    from: "ab",
    unit: "/ Stunde",
    items: [
      { title: "Büro- & Praxisreinigung", amount: "40 €", text: "Diskret, hygienisch und effizient, außerhalb Ihrer Öffnungszeiten." },
      { title: "Private Hausreinigung", amount: "25 €", text: "Für Familien, Singles und Senioren, die regelmäßige Sauberkeit möchten." },
    ] as const satisfies readonly (CopyBlock & { amount: string })[],
    note: "Die Kosten hängen von Aufwand, Raumgröße und Häufigkeit ab. Nach einem kurzen Gespräch erstellen wir Ihnen ein kostenloses, unverbindliches Angebot.",
  },
  about: {
    id: links.about.id,
    title: "Persönlich und zuverlässig",
    person: {
      name: founder,
      role: "Gründerin",
      signature: "Loredana",
      quote: "Ich habe dieses Unternehmen gegründet, weil eine saubere Umgebung viel ausmacht: Man arbeitet und lebt dort besser. Mit meinem Team kümmere ich mich um Büros, Praxen und Haushalte. Sie sagen uns, was Ihnen wichtig ist, wir hören zu und setzen es um.",
      image: { src: loredana, alt: `Porträt von ${founder}` },
    },
    team: {
      title: "Unser Team",
      text: "Menschen, die ihr Handwerk verstehen.",
      image: { src: team, alt: "Fünf Personen sitzen nebeneinander im Freien" },
      items: [
        "Erfahren und professionell",
        "Referenzen geprüft",
        "Persönlich kennengelernt und ausgewählt",
        "Ehrlich und zuverlässig",
        "Versichert und abgesichert",
      ],
    },
  },
  testimonials: {
    title: "Kundenstimmen",
    items: testimonials,
  },
  area: {
    title: "Einsatzgebiet",
    image: neighborhood,
    items: area,
    vicinity: "und Umgebung",
    region: "Darmstadt und Umgebung",
  },
  contact: {
    id: links.contact.id,
    title: "Reinigung anfragen",
    text: "Rufen Sie uns an oder schreiben Sie uns. Wir melden uns persönlich bei Ihnen.",
    phone,
    phoneInternational: "+491771840199",
    email,
    person: founder,
    address,
    hoursLabel: "Öffnungszeiten",
    hoursText: "8:00–18:00 Uhr, 7 Tage die Woche",
    openingHours,
  },
  contactPage: {
    href: "/kontakt",
    title: "Kontaktieren Sie uns direkt",
    description: "Fragen Sie eine Reinigung für Ihr Büro, Ihre Praxis oder Ihren Haushalt in Darmstadt und Umgebung an.",
    formTitle: "Formular ausfüllen und Rückmeldung erhalten",
    intro: "Wir melden uns per E-Mail oder, wenn Sie eine Telefonnummer angeben, telefonisch bei Ihnen und besprechen die nächsten Schritte.",
    emailTitle: "Kontakt per E-Mail",
    formLink: "Zum Anfrageformular",
    form: {
      requiredHint: "Mit * markierte Felder sind Pflichtfelder.",
      privacyText: "Wir verwenden Ihre Angaben zur Bearbeitung Ihrer Anfrage.",
      privacyLabel: "Datenschutzhinweise zum Kontaktformular",
      selectPlaceholder: "Wählen Sie eine Option",
      submit: "Anfrage senden",
      pending: "Anfrage wird gesendet …",
      submitted: "Gesendet",
      reviewFields: "Eingaben prüfen",
      retry: "Erneut versuchen",
      toast: {
        close: "Meldung schließen",
        success: "Anfrage gesendet.",
        invalid: "Bitte überprüfen Sie die markierten Felder.",
        failed: "Anfrage konnte nicht gesendet werden.",
        unavailable: "Das Formular ist derzeit nicht verfügbar.",
      },
      success: "Vielen Dank. Ihre Anfrage wurde gesendet. Wir melden uns bei Ihnen.",
      invalid: "Bitte überprüfen Sie die markierten Felder.",
      unavailable: "Das Formular ist derzeit nicht verfügbar. Schreiben Sie uns bitte direkt per E-Mail.",
      failed: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns per E-Mail.",
      mailSubject: "Neue Reinigungsanfrage über ANJO Gebäudeservice",
      frequency: [
        { value: "weekly", label: "1× pro Woche" },
        { value: "twice-weekly", label: "2× pro Woche" },
        { value: "once", label: "Nur einmalig" },
        { value: "discuss", label: "Noch unklar / möchte ich besprechen" },
      ],
      fields: [
        { name: "name", type: "text", label: "Wie dürfen wir Sie ansprechen?", error: "Bitte geben Sie Ihren Namen an.", required: true, maxLength: 100, autoComplete: "name" },
        { name: "area", type: "text", label: "In welchem Ort oder Stadtteil soll gereinigt werden?", error: "Bitte geben Sie den Ort oder Stadtteil an.", required: true, maxLength: 120 },
        { name: "frequency", type: "select", label: "Wie oft soll gereinigt werden?", error: "Bitte wählen Sie eine Häufigkeit aus.", required: true, maxLength: 24 },
        { name: "size", type: "text", label: "Wie groß sind die Räume oder wie viele Zimmer sollen gereinigt werden?", error: "Bitte geben Sie die Größe oder die Anzahl der Zimmer an.", required: true, maxLength: 120 },
        { name: "email", type: "email", label: "E-Mail-Adresse", error: "Bitte geben Sie eine gültige E-Mail-Adresse an.", required: true, maxLength: 254, autoComplete: "email" },
        { name: "phone", type: "tel", label: "Telefonnummer für Rückfragen (freiwillig)", error: "Bitte überprüfen Sie Ihre Telefonnummer.", required: false, maxLength: 40, autoComplete: "tel" },
        { name: "notes", type: "textarea", label: "Gibt es besondere Wünsche oder Hinweise? (freiwillig)", error: "Bitte kürzen Sie Ihre Hinweise auf höchstens 2.000 Zeichen.", required: false, maxLength: 2000 },
      ] as const satisfies readonly InquiryField[],
    },
  },
  footer: {
    copyright: `© 2026 ${name}`,
    legalNav: "Rechtliche Informationen",
  },
  legal: {
    provider: {
      name: owner,
      business: name,
      country: "Deutschland",
      phoneLabel: "Telefon",
      emailLabel: "E-Mail",
    },
    impressum: {
      href: "/impressum",
      title: "Impressum",
      intro: "Angaben nach § 5 Digitale-Dienste-Gesetz (DDG)",
      providerTitle: "Anbieterin",
      contactTitle: "Kontakt",
      vatLabel: "Umsatzsteuer-Identifikationsnummer",
      businessIdLabel: "Wirtschafts-Identifikationsnummer",
      registerLabel: "Register und Registernummer",
      disputeTitle: "Verbraucherstreitbeilegung",
      disputeText: "Wir sind weder verpflichtet noch bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      addressPending: "Vorschau. Die vollständige Geschäftsanschrift mit Straße und Hausnummer fehlt noch.",
    },
    datenschutz: {
      href: "/datenschutz",
      title: "Datenschutz",
      intro: "Hier erfahren Sie, welche personenbezogenen Daten wir beim Besuch dieser Website und bei einer Kontaktaufnahme verarbeiten.",
      pending: "Vorschau. Die vollständige Anschrift sowie Angaben zum Hosting, zum E-Mail-Dienst und zu den Serverprotokollen können noch fehlen.",
      controllerTitle: "Verantwortliche",
      hostingTitle: "Website und Serverprotokolle",
      hostingText: "Beim Abruf der Website verarbeitet der Server die IP-Adresse, den Zeitpunkt, die angeforderte Seite sowie die vom Browser übermittelten technischen Angaben. Diese Daten werden für die Auslieferung der Website und zur Sicherung des Betriebs verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse liegt im zuverlässigen Betrieb und im Schutz der Website vor Missbrauch.",
      hostLabel: "Hosting-Anbieter und Serverstandort",
      logsLabel: "Speicherdauer der Serverprotokolle",
      contactTitle: "Anfragen per Formular, E-Mail oder Telefon",
      contactText: "Wir verarbeiten Ihre Kontaktdaten und den Inhalt Ihrer Anfrage, um sie zu beantworten und gegebenenfalls ein Angebot vorzubereiten. Beim Formular gehören dazu Name, Ort oder Stadtteil, Reinigungshäufigkeit, Raumgröße oder Zimmeranzahl und E-Mail-Adresse. Eine Telefonnummer und weitere Hinweise können Sie freiwillig angeben. Ohne die als Pflichtfelder markierten Angaben können wir eine Anfrage über das Formular nicht bearbeiten.",
      contactBasis: "Geht es um ein Angebot oder einen Vertrag, beruht die Verarbeitung auf Art. 6 Abs. 1 Buchst. b DSGVO. Andere Anfragen bearbeiten wir auf Grundlage von Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse ist es, eingehende Anfragen zu beantworten.",
      contactStorage: "Das Formular leitet die Anfrage an unser E-Mail-Postfach weiter. Die Website legt dafür keine Anfragedatenbank an. Wir bewahren Anfragen auf, solange dies zur Bearbeitung erforderlich ist. Im Anschluss werden sie gelöscht, soweit keine gesetzlichen Aufbewahrungspflichten bestehen oder die Angaben zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen benötigt werden.",
      mailLabel: "E-Mail-Anbieter und Serverstandort",
      recipientsTitle: "Empfänger und Verarbeitungsorte",
      recipientsText: "Zugriff auf Anfragen haben die für die Bearbeitung zuständigen Personen. Der Hosting-Anbieter und der E-Mail-Dienst verarbeiten die für ihre Leistungen erforderlichen Daten. Eine Verarbeitung außerhalb des Europäischen Wirtschaftsraums und die dafür maßgeblichen Garantien werden hier angegeben, soweit sie beim eingesetzten Dienst anfallen.",
      transferLabel: "Verarbeitung außerhalb des Europäischen Wirtschaftsraums",
      devicesTitle: "Cookies und externe Inhalte",
      devicesText: "Die Website selbst setzt keine Analyse- oder Werbe-Cookies ein und enthält keine eingebetteten Karten, Videos oder Social-Media-Plugins. Bilder und Schriftdateien werden für diese Website bereitgestellt. Wenn Sie einen externen Link öffnen, gelten die Datenschutzhinweise der dortigen Anbieter.",
      rightsTitle: "Ihre Rechte",
      rightsText: "Unter den jeweiligen Voraussetzungen der DSGVO können Sie Auskunft und Berichtigung, Löschung, Einschränkung der Verarbeitung sowie Datenübertragbarkeit verlangen (Art. 15 bis 18 und 20 DSGVO). Wenden Sie sich dafür an die oben genannte Verantwortliche.",
      objectionTitle: "Widerspruchsrecht",
      objectionText: "Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 Buchst. f DSGVO verarbeiten, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 Abs. 1 DSGVO).",
      complaintTitle: "Beschwerde bei einer Aufsichtsbehörde",
      complaintText: "Nach Art. 77 DSGVO können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren, etwa an Ihrem Wohnort, Arbeitsort oder am Ort des vermuteten Verstoßes. Für Unternehmen in Hessen kommt insbesondere folgende Aufsichtsbehörde in Betracht.",
      authority: {
        name: "Der Hessische Beauftragte für Datenschutz und Informationsfreiheit",
        address: "Postfach 3163, 65021 Wiesbaden",
        href: "https://datenschutz.hessen.de/service/beschwerde-uebermitteln",
        label: "Beschwerde beim HBDI einreichen",
      },
    },
  },
  notFound: {
    title: "Seite nicht gefunden",
    text: "Die aufgerufene Seite ist nicht verfügbar.",
  },
} as const;

export const phoneHref = `tel:${site.contact.phoneInternational}`;
export const emailHref = `mailto:${site.contact.email}`;
