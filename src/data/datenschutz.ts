// Datenschutzerklärung, adapted from the TEF site (etnw/tef-website,
// src/data/datenschutz.ts): same provider (ETNW Consulting), same hosting
// (Cloudflare Workers), same booking link (Zeeg, plain link, not embedded),
// plus Navneeta's Calendly link (also a plain link).
// It describes what this site does: no cookies, self-hosted fonts, no analytics,
// no contact form. Re-check it whenever a service is added (form, analytics,
// embeds) and when the provider changes from ETNW Consulting to the HTV entity.
//
// Still requires qualified legal review before it is relied upon.

import { site } from './site';

export interface LegalSection {
  id: string;
  navLabel: string;
  heading: string;
  /** Paragraphs; a nested array renders as a bulleted list. */
  blocks: (string | string[])[];
  /** Opens a wider break above this section, marking a shift in subject matter. */
  breakBefore?: boolean;
}

export const sections: LegalSection[] = [
  {
    id: 'verantwortlicher',
    navLabel: 'Verantwortlicher',
    heading: '1. Verantwortlicher',
    blocks: [
      'Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:',
      `${site.legal.person}<br>${site.legal.entity}<br>${site.legal.street}<br>${site.legal.postalCode} ${site.legal.city}<br>${site.legal.country}`,
      `Telefon: ${site.phone}<br>E-Mail: ${site.email}`,
      'Ein Datenschutzbeauftragter ist nicht bestellt, da die Voraussetzungen des Art. 37 DSGVO in Verbindung mit § 38 BDSG nicht vorliegen.',
    ],
  },
  {
    id: 'allgemeines',
    navLabel: 'Allgemeine Hinweise',
    heading: '2. Allgemeine Hinweise zur Datenverarbeitung',
    blocks: [
      'Wir verarbeiten personenbezogene Daten nur, soweit dies für die Bereitstellung dieser Website und für die von Ihnen gewünschte Kontaktaufnahme erforderlich ist.',
      'Diese Website ist eine reine Informationsseite. Sie enthält kein Kontaktformular, keine Registrierung, keinen Login und keinen Bestellvorgang. Es werden keine Daten zu Werbezwecken verarbeitet, kein Profiling betrieben und keine automatisierten Entscheidungen im Sinne des Art. 22 DSGVO getroffen.',
      'Rechtsgrundlagen der Verarbeitung sind, je nach Vorgang, Art. 6 Abs. 1 lit. b DSGVO (Vertrag oder vorvertragliche Maßnahmen) sowie Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und funktionsfähigen Betrieb der Website).',
    ],
  },
  {
    id: 'hosting',
    navLabel: 'Hosting',
    heading: '3. Hosting',
    blocks: [
      'Diese Website wird als statische Website über die Plattform Cloudflare Workers bereitgestellt. Anbieter ist die Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA, in der Europäischen Union vertreten durch die Cloudflare Germany GmbH, Rosental 7, 80331 München.',
      'Cloudflare verarbeitet die Daten in unserem Auftrag als Auftragsverarbeiter im Sinne des Art. 28 DSGVO auf Grundlage des Cloudflare Data Processing Addendum. Beim Aufruf der Website werden die Inhalte über das weltweite Netzwerk von Cloudflare ausgeliefert; dabei kann es zu einer Übermittlung personenbezogener Daten, insbesondere Ihrer IP-Adresse, in Drittländer einschließlich der USA kommen.',
      'Cloudflare, Inc. ist nach dem EU-US Data Privacy Framework zertifiziert. Ergänzend enthält das Data Processing Addendum die Standardvertragsklauseln der Europäischen Kommission nach Art. 46 Abs. 2 lit. c DSGVO. Die Übermittlung ist damit auf zwei voneinander unabhängige Garantien gestützt.',
      'Rechtsgrundlage für den Einsatz ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in einer sicheren, performanten und ausfallsicheren Bereitstellung dieser Website.',
    ],
  },
  {
    id: 'logfiles',
    navLabel: 'Server-Logfiles',
    heading: '4. Server-Logfiles',
    blocks: [
      'Beim Aufruf dieser Website werden durch den Hosting-Anbieter automatisch Informationen erfasst, die Ihr Browser übermittelt. Dies sind in der Regel:',
      [
        'IP-Adresse des anfragenden Endgeräts',
        'Datum und Uhrzeit des Zugriffs',
        'Name und URL der abgerufenen Datei',
        'übertragene Datenmenge und Meldung über den Erfolg des Abrufs',
        'verwendeter Browsertyp und dessen Version sowie das Betriebssystem',
        'zuvor besuchte Seite (Referrer), sofern übermittelt',
      ],
      'Diese Daten sind für uns keinem konkreten Nutzer zuordenbar und werden nicht mit anderen Datenquellen zusammengeführt. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO zum Zweck der Auslieferung der Website sowie zur Gewährleistung von Stabilität und Sicherheit.',
      'Die Logdaten werden von Cloudflare als Auftragsverarbeiter verarbeitet. Die auf der Workers-Plattform erhobenen Protokolldaten werden höchstens sieben Tage vorgehalten und anschließend automatisch gelöscht.',
      'Darüber hinaus übermittelt Ihr Browser über den Standard Network Error Logging technische Fehlerberichte an Cloudflare, wenn beim Abruf der Website ein Netzwerkfehler auftritt. Erfolgreiche Abrufe werden dabei nicht gemeldet.',
    ],
  },
  {
    id: 'cookies',
    navLabel: 'Cookies',
    heading: '5. Cookies',
    blocks: [
      'Diese Website setzt keine Cookies und verwendet keine vergleichbaren Technologien wie Local Storage oder Session Storage, um Informationen auf Ihrem Endgerät zu speichern oder auszulesen.',
      'Eine Einwilligung nach § 25 Abs. 1 TDDDG ist daher nicht erforderlich. Aus diesem Grund wird auf dieser Website kein Cookie-Banner angezeigt.',
    ],
  },
  {
    id: 'kontakt',
    navLabel: 'Kontaktaufnahme',
    heading: '6. Kontaktaufnahme per E-Mail und Telefon',
    blocks: [
      'Wenn Sie uns per E-Mail oder Telefon kontaktieren, werden die von Ihnen mitgeteilten Daten, einschließlich Ihrer Kontaktdaten und des Inhalts Ihrer Anfrage, bei uns gespeichert, um Ihre Anfrage zu bearbeiten.',
      'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage auf den Abschluss oder die Durchführung eines Vertrages gerichtet ist. In allen übrigen Fällen ist Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO aufgrund unseres berechtigten Interesses an der Beantwortung von Anfragen.',
      'Wir geben diese Daten nicht ohne Ihre Einwilligung weiter. Sie verbleiben bei uns, bis der Zweck der Speicherung entfällt, Sie uns zur Löschung auffordern oder gesetzliche Aufbewahrungsfristen dem entgegenstehen.',
    ],
  },
  {
    id: 'zeeg',
    navLabel: 'Terminbuchung',
    heading: '7. Terminbuchung über Zeeg und Calendly',
    blocks: [
      'Für die Vereinbarung von Gesprächsterminen verlinken wir auf zwei externe Buchungsdienste: Zeeg (zeeg.me) für Termine mit Etienne Winkelmuller und Calendly (calendly.com) für Termine mit Navneeta Deo.',
      'Die Buchungsseiten sind nicht in diese Website eingebettet; es werden weder Skripte noch iFrames von Zeeg oder Calendly auf dieser Website geladen.',
      'Erst wenn Sie einen der Links aktiv anklicken, verlassen Sie diese Website und rufen die Seiten des jeweiligen Anbieters auf. Ab diesem Zeitpunkt ist der Anbieter für die Verarbeitung Ihrer Daten verantwortlich. Die von Ihnen dort eingegebenen Angaben, typischerweise Name, E-Mail-Adresse, gewünschter Termin und Zeitzone sowie gegebenenfalls eine Nachricht, werden an uns übermittelt, damit wir den Termin wahrnehmen können.',
      'Zeeg: Anbieter ist die Zeeg GmbH, c/o Moghaddas, Friedrichstraße 114 A, 10117 Berlin, eingetragen im Handelsregister des Amtsgerichts Berlin (Charlottenburg) unter HRB 253807 B. Der Anbieter verarbeitet die Daten nach eigenen Angaben ausschließlich auf Servern in Deutschland. Eine Übermittlung in ein Drittland findet insoweit nicht statt.',
      // Calendly facts as of 11 December 2026, from calendly.com/privacy, calendly.com/dpa and the
      // Calendly help centre (data storage). TODO: add Calendly's postal address once confirmed.
      'Calendly: Anbieter ist die Calendly, LLC mit Sitz in den USA. Calendly speichert die Daten nach eigenen Angaben in Rechenzentren in den USA; bei einer Buchung über Calendly werden Ihre Daten daher in ein Drittland übermittelt. Calendly ist nach eigenen Angaben nach dem EU-US Data Privacy Framework zertifiziert. Für den Fall, dass dieses Abkommen entfällt, sieht die Auftragsverarbeitungsvereinbarung von Calendly die Standardvertragsklauseln der Europäischen Kommission vor. Weitere Informationen finden Sie in den Datenschutzhinweisen von Calendly unter calendly.com/privacy.',
      'Rechtsgrundlage für die Terminvereinbarung ist Art. 6 Abs. 1 lit. b DSGVO.',
    ],
  },
  {
    id: 'externe-ressourcen',
    navLabel: 'Externe Ressourcen',
    heading: '8. Externe Schriftarten und Ressourcen',
    blocks: [
      'Die auf dieser Website verwendeten Schriftarten werden ausschliesslich lokal von unserem eigenen Server ausgeliefert. Es besteht keine Verbindung zu Google Fonts oder einem anderen Content Delivery Network für Schriften. Beim Aufruf dieser Website wird dadurch keine IP-Adresse an einen Schriftanbieter übertragen.',
      'Die Website bindet darüber hinaus keine externen Skripte, Karten, Videos, Social-Media-Plugins oder sonstigen Inhalte Dritter ein.',
      'Die Seite enthält Links zu externen Websites, insbesondere zu LinkedIn, YouTube und zu den Terminbuchungsdiensten. Diese Links werden erst durch Ihren Klick aktiv. Auf die Datenverarbeitung durch die verlinkten Anbieter haben wir keinen Einfluss; es gelten deren Datenschutzbestimmungen.',
    ],
  },
  {
    id: 'webanalyse',
    navLabel: 'Webanalyse',
    heading: '9. Webanalyse',
    blocks: [
      'Diese Website verwendet keine Webanalyse-Dienste. Es findet keine Reichweitenmessung, kein Tracking, kein Retargeting und keine Erstellung von Nutzungsprofilen statt.',
      'Es werden insbesondere weder Google Analytics noch vergleichbare Dienste eingesetzt.',
    ],
  },
  {
    id: 'rechte',
    navLabel: 'Betroffenenrechte',
    heading: '10. Ihre Rechte als betroffene Person',
    // Sections 1 to 9 describe what is processed; 10 to 12 cover the reader's
    // rights, retention and changes. The wider break marks that shift.
    breakBefore: true,
    blocks: [
      'Ihnen stehen gegenüber uns hinsichtlich der Sie betreffenden personenbezogenen Daten die folgenden Rechte zu:',
      [
        'Recht auf Auskunft (Art. 15 DSGVO)',
        'Recht auf Berichtigung (Art. 16 DSGVO)',
        'Recht auf Löschung (Art. 17 DSGVO)',
        'Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)',
        'Recht auf Datenübertragbarkeit (Art. 20 DSGVO)',
        'Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)',
      ],
      'Soweit die Verarbeitung auf einer Einwilligung beruht, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmässigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt davon unberührt (Art. 7 Abs. 3 DSGVO).',
      'Zur Ausübung Ihrer Rechte genügt eine formlose Mitteilung an die oben genannten Kontaktdaten.',
      'Unbeschadet anderweitiger Rechtsbehelfe steht Ihnen ein Beschwerderecht bei einer Aufsichtsbehörde zu (Art. 77 DSGVO). Die für uns zuständige Aufsichtsbehörde ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.',
    ],
  },
  {
    id: 'speicherdauer',
    navLabel: 'Speicherdauer',
    heading: '11. Speicherdauer',
    blocks: [
      'Sofern in dieser Erklärung keine speziellere Speicherdauer genannt ist, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck der Verarbeitung entfällt.',
      'Machen Sie ein berechtigtes Löschersuchen geltend oder widerrufen Sie eine Einwilligung, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung haben. Im letztgenannten Fall erfolgt die Löschung, nachdem diese Gründe entfallen sind, insbesondere nach Ablauf handels- und steuerrechtlicher Aufbewahrungsfristen.',
    ],
  },
  {
    id: 'aenderungen',
    navLabel: 'Änderungen',
    heading: '12. Änderungen dieser Datenschutzerklärung',
    blocks: [
      'Wir passen diese Datenschutzerklärung an, sobald Änderungen an der Website oder an den eingesetzten Diensten dies erforderlich machen oder sich die Rechtslage ändert. Es gilt jeweils die auf dieser Seite veröffentlichte Fassung.',
    ],
  },
];

// Shown at the foot of the page. Update whenever the text above changes.
export const stand = '11. Dezember 2026';
