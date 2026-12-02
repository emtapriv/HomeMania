// Hier werden die Tagesräume registriert. Neue Räume: js/rooms/dayXX.js anlegen und unten eintragen.
// (Diese Datei lädt das Spiel bei jedem Start frisch, neue Türchen erscheinen deshalb sofort.)
import { DAY01 } from './day01.js';
import { DAY02 } from './day02.js';
import { DAY03 } from './day03.js';

export const ROOMS = {
  1: DAY01,
  2: DAY02,
  3: DAY03,
};
