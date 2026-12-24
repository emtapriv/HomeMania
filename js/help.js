// Willkommens-Briefing und Hilfetexte (❓ oben rechts)
import { GAME, WERKSTATT } from './config.js';

export const BRIEFING = [
  {
    icon: '🎅',
    title: 'Willkommen am Nordpol!',
    html: `<p>Der Weihnachtsmann hat Personalmangel. Darum übernehmen dieses Jahr <b>sechs geheime Wichtel</b> die Bescherung – und du bist einer davon.</p>
      <p><b>Dein Ziel:</b> Geschenke finden, sie dem <b>richtigen</b> Wichtel schenken und dabei möglichst viele <b>Weihnachtsgeister-Punkte 👻</b> sammeln.</p>`,
  },
  {
    icon: '🗺️',
    title: 'Jeden Tag ein Türchen',
    html: `<p>Auf der Karte geht jeden Morgen ein neues Häuschen auf. Drinnen: ein liebevoll verwüsteter Raum mit <b>6 versteckten Geschenken</b> und <b>einem geheimen Brief</b>.</p>
      <p>Tippe auf alles, was verdächtig aussieht – Schubladen, Kissen, Laternen … Manche Dinge sind nur Ablenkung. Die Katze zum Beispiel. Die Katze ist <i>immer</i> nur Ablenkung.</p>`,
  },
  {
    icon: '🎁',
    title: 'Schenken wie ein Profi',
    html: `<p>Gefundene Geschenke landen in deinem <b>Sack 🎒</b>. Schick sie an den Wichtel, zu dem sie passen – bis zu ${GAME.maxSendsPerDay} pro Tag. Sie kommen am nächsten Morgen per <b>Wichtel-Post 📬</b> an.</p>
      <p>Woher du weißt, was passt? Die <b>geheimen Briefe</b> verraten nach und nach Beruf, Hobby, Leibspeise und Sehnsuchtsort jedes Wichtels. Passt dein Geschenk: <b>+${GAME.pointsPerCorrectGift} 👻</b>. Passt es nicht, darf der Empfänger es weiterverschenken. Peinlich, aber verkraftbar.</p>`,
  },
  {
    icon: '🤫',
    title: 'Pssst – streng geheim!',
    html: `<p>Niemand weiß, wer hinter welchem Wichtel steckt. Verrate dich nicht! Ab und zu wirst du außerdem in die <b>Adventswerkstatt</b> berufen und darfst selbst ein Türchen gestalten.</p>
      <p>Am Ende wird gerätselt: Wer war wer – und wer hat welches Türchen gebaut?</p>
      <p class="muted">Alles Weitere findest du im Menü ☰. Und wenn du irgendwo nicht weiterweißt: Das <b>❓ oben rechts</b> erklärt dir jede Seite.</p>`,
  },
];

const H = {
  calendar: {
    title: '🗺️ Die Karte',
    html: `<p>Hier siehst du die <b>Reise der Wichtel</b>. Jedes Häuschen ist ein Türchen.</p>
      <ul class="steps">
        <li><b>Leuchtendes, hüpfendes Häuschen</b>: das Türchen von heute – antippen und hinein!</li>
        <li><b>🔒 Graues Häuschen</b>: öffnet sich erst an seinem Tag.</li>
        <li>Unter jedem Häuschen steht dein Fortschritt: <b>🎁 gefundene Geschenke</b> und <b>✉️</b>, wenn du den Brief gefunden hast. Ein ⭐ heißt: alles entdeckt.</li>
        <li>Der kleine graue Wichtel zeigt, wo die Reise gerade steht.</li>
        <li><b>Geheime Stationen</b> unten: Türchen, deren Ort noch niemand kennt.</li>
      </ul>
      <p>Vergangene Türchen kannst du jederzeit nochmal besuchen und Verpasstes nachholen.</p>`,
  },
  room: {
    title: '🚪 Der Tagesraum',
    html: `<p>In jedem Raum sind <b>6 Geschenke</b> und <b>1 geheimer Brief</b> versteckt.</p>
      <ul class="steps">
        <li><b>Antippen</b>: Schubladen gehen auf, Kissen fliegen hoch, Laternen kippen … Taucht ein Geschenk auf, landet es in deinem Sack.</li>
        <li><b>Ablenkungen</b>: Manche Dinge reagieren nur witzig – dort ist nichts.</li>
        <li><b>💡 Tipp</b>: lässt eine noch unentdeckte Stelle kurz funkeln.</li>
        <li><b>🎬</b> (falls vorhanden): spielt den Prolog des Türchens nochmal ab.</li>
        <li>Oben steht dein Fortschritt: wie viele Geschenke du hast und ob der Brief gefunden ist.</li>
        <li>Auf dem Handy kannst du den Raum <b>seitlich verschieben</b>.</li>
      </ul>`,
  },
  sack: {
    title: '🎒 Dein Geschenkesack',
    html: `<ul class="steps">
        <li>Hier liegen alle gefundenen Geschenke – und solche, die dir geschenkt wurden, aber nicht zu dir gepasst haben.</li>
        <li><b>Verschenken</b>: Wichtel auswählen, fertig. Bis zu ${GAME.maxSendsPerDay} Geschenke pro Tag. Sie kommen am nächsten Morgen an.</li>
        <li>Überlege gut: Passt das Geschenk zu Beruf, Hobby, Leibspeise oder Sehnsuchtsort des Empfängers? Dann gibt's <b>+${GAME.pointsPerCorrectGift} 👻</b> für dich.</li>
        <li><b>Gabentisch</b>: Geschenke, die perfekt zu <i>dir</i> passen, darfst du behalten.</li>
      </ul>`,
  },
  send: {
    title: '📮 Verschenken',
    html: `<p>Wähle den Wichtel, zu dem das Geschenk am besten passt. Hinweise findest du in den <b>Steckbriefen 📜</b> – dort stehen alle Eigenschaften, die die gefundenen Briefe schon verraten haben.</p>
      <p>Dich selbst kannst du nicht beschenken. Netter Versuch. 😉</p>`,
  },
  post: {
    title: '📬 Der Briefkasten',
    html: `<ul class="steps">
        <li>{{POST_RULE}}</li>
        <li><b>Auspacken</b>: Passt das Geschenk zu dir, wandert es auf deinen Gabentisch und der Absender bekommt Punkte. Passt es nicht, landet es in deinem Sack zum Weiterverschenken.</li>
        <li><b>Deine verschickten Geschenke</b>: 🛷 unterwegs · 📭 zugestellt · ✔ hat gepasst (+Punkte) · ✘ hat nicht gepasst.</li>
      </ul>`,
  },
  journal: {
    title: '📜 Die Steckbriefe',
    html: `<p>Deine Detektiv-Akte! Für jeden Wichtel siehst du seine Hintergrundgeschichte und die Eigenschaften, die du schon herausgefunden hast.</p>
      <ul class="steps">
        <li>Jede Eigenschaft wird durch einen <b>geheimen Brief</b> in einem Tagesraum verraten.</li>
        <li><b>🔍</b> heißt: Der Brief ist schon versteckt – such ihn im Raum des angegebenen Tages.</li>
        <li><b>🔒</b> heißt: Der Brief kommt erst an einem späteren Tag.</li>
        <li>Mit <b>✉️</b> kannst du gefundene Briefe nochmal lesen.</li>
      </ul>
      <p>Nutze die Steckbriefe, um Geschenke richtig zu verschenken – und um am Ende zu erraten, wer hinter welchem Wichtel steckt.</p>`,
  },
  ranking: {
    title: '🏆 Die Rangliste',
    html: `<p>Für jedes Geschenk, das beim Empfänger <b>perfekt passt</b>, bekommt der Absender <b>${GAME.pointsPerCorrectGift} Weihnachtsgeister-Punkte 👻</b>. Hier siehst du, welcher Wichtel vorne liegt.</p>
      <p>Punkte gibt es erst, wenn der Empfänger sein Paket <b>auspackt</b> – also nicht wundern, wenn es etwas dauert.</p>`,
  },
  menu: {
    title: '☰ Das Menü',
    html: `<ul class="steps">
        <li><b>🎭 Wer bin ich?</b> zeigt deinen geheimen Wichtel – nur hier, damit niemand über deine Schulter spickt.</li>
        <li><b>🛠️ Adventswerkstatt</b>: Wenn du berufen wirst, gestaltest du hier dein eigenes Türchen.</li>
        <li><b>🔔 Erinnerungen</b>: Mitteilungen aufs Handy, wenn ein Türchen aufgeht.</li>
        <li><b>📝 Mein Steckbrief</b>: deine eigenen Angaben ansehen und ändern.</li>
      </ul>`,
  },
  whoami: {
    title: '🎭 Wer bin ich?',
    html: `<p>Hinter dem roten Deckel steht dein <b>geheimer Wichtel-Name</b> samt Geschichte. Tippe zum Aufdecken – aber nur, wenn niemand mitschaut!</p>
      <p>Die anderen kennen dich nur unter diesem Namen. Am Ende wird gerätselt, wer wer ist.</p>`,
  },
  profile: {
    title: '📝 Dein Steckbrief',
    html: `<p>Wähle für <b>Beruf, Hobby, Leibspeise und Sehnsuchtsort</b> je eine Kategorie und erzähl optional etwas dazu.</p>
      <ul class="steps">
        <li>Die Kategorien entscheiden, welche Geschenke zu dir <b>passen</b> – und damit, wer Punkte bekommt.</li>
        <li>Die anderen erfahren deine Angaben <b>nach und nach</b> durch die geheimen Briefe in den Tagesräumen.</li>
        <li>Du kannst den Steckbrief jederzeit ändern – sei aber fair zu den anderen. 😇</li>
      </ul>`,
  },
  werkstatt: {
    title: '🛠️ Die Adventswerkstatt',
    html: `<p>Reihum gestalten die Wichtel die Türchen. Hier siehst du deine Aufträge.</p>
      <ul class="steps">
        <li>Zwei Tage vorher wirst du <b>berufen</b>, Abgabe ist am Vorabend um ${WERKSTATT.deadlineHour}:00 Uhr.</li>
        <li>Am Abend baut die <b>Zauber-Zimmerei</b> deinen Raum. Danach steht hier ihre Rückmeldung.</li>
        <li>Wer welches Türchen gestaltet hat, ist streng geheim – das wird am Ende erraten.</li>
      </ul>`,
  },
  designform: {
    title: '🚪 Türchen gestalten',
    html: `<p>Beschreibe in eigenen Worten, wie dein Türchen aussehen soll – je bildhafter, desto besser:</p>
      <ul class="steps">
        <li><b>Ort</b>: wo die Reise hingeht (erscheint auf der Karte).</li>
        <li><b>Szene</b>: Räume, Gegenstände, Tiere, Stimmung – alles erlaubt.</li>
        <li><b>Verstecke</b>: wo Geschenke und der Brief liegen sollen. Es werden immer 6 Geschenke und 1 Brief.</li>
        <li><b>Ablenkungen</b>: witzige Reaktionen, wenn man auf etwas ohne Geschenk tippt.</li>
      </ul>
      <p>Du kannst bis zur Abgabefrist beliebig oft ändern.</p>`,
  },
  berufung: {
    title: '📜 Die Berufung',
    html: `<p>Herzlichen Glückwunsch – oder Beileid! Du wurdest in die <b>Adventswerkstatt</b> berufen und darfst ein Türchen gestalten. Tippe auf „Türchen gestalten“, um deinen Plan einzureichen. Später findest du ihn im Menü unter 🛠️.</p>`,
  },
  push: {
    title: '🔔 Erinnerungen',
    html: `<p>Lass dich vom Nordpol erinnern: morgens, wenn ein Türchen aufgeht, abends, wenn noch etwas offen ist – und wenn du in die Werkstatt berufen wirst.</p>
      <p>Auf dem <b>iPhone</b> funktioniert das nur, wenn das Spiel als App-Symbol auf dem Home-Bildschirm liegt. Die Anleitung steht direkt im Menüpunkt.</p>`,
  },
  ziel: {
    title: '🏁 Der Zielraum',
    html: `<ul class="steps">
        <li><b>Siegerehrung</b>: Auf dem Treppchen stehen die Wichtel mit den meisten Weihnachtsgeister-Punkten 👻. Solange noch Pakete ungeöffnet sind, kann sich die Reihenfolge ändern.</li>
        <li><b>Wer war wer?</b> Ordne jedem Wichtel einen echten Namen zu. Du kannst deinen Tipp ändern, bis die Spielleitung auflöst. Punkte gibt es dafür nicht, nur Ruhm.</li>
        <li><b>Wichtel-Dash</b>: Im Rennen kannst du bis zu drei Extra-Geschenke gewinnen. Jedes bringt eine Extra-Briefmarke mit. Sind mehrere Wichtel im Startraum, könnt ihr gegeneinander fahren. Jeder wählt vorher einen Streckenabschnitt, der Rest wird ausgelost.</li>
      </ul>`,
  },
  namen: {
    title: '✍️ Echte Namen',
    html: `<p>Trage zu jedem Link den Namen der Person ein, der du ihn geschickt hast. Welcher Wichtel dahintersteckt, erfährst auch du erst mit der Auflösung.</p>
      <p>Die anderen sehen bis dahin nur die alphabetische Namensliste zum Raten.</p>`,
  },
  leitung: {
    title: '📊 Spielleitung',
    html: `<p>Nur für die Spielleitung: Fortschritt aller Links ohne Wichtel-Namen, Status der Adventswerkstatt und Nachrichten an alle oder einzelne Links.</p>`,
  },
  login: {
    title: '🔑 Anmelden',
    html: `<p>Zum Mitspielen brauchst du deinen <b>persönlichen Wichtel-Link</b>. Öffne ihn einmal auf deinem Gerät – danach erkennt dich das Spiel automatisch.</p>`,
  },
};

export function helpFor(context, { express = false } = {}) {
  const h = H[context] || H.calendar;
  const rule = express
    ? '<b>Express-Post:</b> Jedes Geschenk, das dir jemand schickt, liegt am nächsten Morgen im Briefkasten. Hat dir niemand etwas geschickt, kommt ein Paket direkt vom Nordpol.'
    : 'Jeden Tag kommt <b>genau ein Paket</b> für dich an – von einem geheimen Wichtel oder, wenn dir niemand etwas geschickt hat, direkt vom Nordpol.';
  return { ...h, html: h.html.replace('{{POST_RULE}}', rule) };
}
