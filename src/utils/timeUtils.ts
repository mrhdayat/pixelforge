/**
 * Time-of-day detection for evening mode neon intensification.
 * At 06:01 PM WIB (UTC+7), neon accents get brighter.
 */

export function isEveningMode(): boolean {
  const now = new Date();
  // Convert to WIB (UTC+7)
  const wibOffset = 7 * 60;
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const wibMinutes = (utcMinutes + wibOffset) % (24 * 60);
  const wibHours = Math.floor(wibMinutes / 60);
  const wibMins = wibMinutes % 60;

  // 06:01 PM = 18:01
  return wibHours > 18 || (wibHours === 18 && wibMins >= 1);
}

export function applyEveningMode(): void {
  const check = () => {
    if (isEveningMode()) {
      document.documentElement.classList.add('evening-mode');
    } else {
      document.documentElement.classList.remove('evening-mode');
    }
  };
  check();
  // Re-check every minute
  setInterval(check, 60_000);
}
