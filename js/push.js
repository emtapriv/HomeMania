// Erinnerungen per Web Push: Gerät anmelden/abmelden, Unterstützung erkennen.
import { GAME } from './config.js';

const ua = navigator.userAgent;
export const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isStandalone = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
export const pushSupported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

function keyToBytes(base64) {
  const pad = '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, c => c.charCodeAt(0));
}

async function idFor(endpoint) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(endpoint));
  return [...new Uint8Array(buf)].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function registration() {
  return navigator.serviceWorker.register('sw.js');
}

export async function currentSubscription() {
  if (!pushSupported) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  return reg ? reg.pushManager.getSubscription() : null;
}

export async function enablePush(store, me) {
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') throw new Error(permission === 'denied' ? 'blocked' : 'dismissed');
  const reg = await registration();
  await navigator.serviceWorker.ready;
  const wanted = keyToBytes(GAME.vapidPublicKey);
  let sub = await reg.pushManager.getSubscription();
  const oldKey = sub?.options?.applicationServerKey ? new Uint8Array(sub.options.applicationServerKey) : null;
  if (sub && oldKey && (oldKey.length !== wanted.length || oldKey.some((b, i) => b !== wanted[i]))) {
    await sub.unsubscribe();   // Absender-Schlüssel wurde gewechselt → neu anmelden
    sub = null;
  }
  sub ||= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: wanted });
  const json = sub.toJSON();
  await store.savePush(await idFor(json.endpoint), {
    wichtel: me, endpoint: json.endpoint, keys: json.keys, createdAt: Date.now(), device: isIOS ? 'ios' : /Android/.test(ua) ? 'android' : 'desktop',
  });
  return sub;
}

export async function disablePush(store) {
  const sub = await currentSubscription();
  if (!sub) return;
  await store.deletePush(await idFor(sub.endpoint)).catch(() => {});
  await sub.unsubscribe();
}
