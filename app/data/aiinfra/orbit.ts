/**
 * Sunlight and eclipse geometry for a dawn-dusk sun-synchronous orbit.
 *
 * Standard textbook geometry, reproducible from the formulas shown in the
 * panel. Simplifications (stated on the page): circular orbit; Earth's shadow
 * as a cylinder (no penumbra, no atmospheric refraction); solar declination
 * from a sine approximation; ascending node at 18:00 local time, held fixed.
 * Checked against an independent calculation; not yet reviewed by an
 * orbital-mechanics specialist.
 */

export const EARTH_RADIUS_KM = 6371;
const MU = 398600.4418; // km^3/s^2
const J2 = 1.08263e-3;
const YEAR_DAYS = 365.2422;
const OBLIQUITY = 23.44;
const deg = Math.PI / 180;

/** Inclination that makes the orbit plane precess once a year (J2 only). */
export function ssoInclinationDeg(altitudeKm: number) {
  const a = EARTH_RADIUS_KM + altitudeKm;
  const n = Math.sqrt(MU / a ** 3);
  const nodalRate = (2 * Math.PI) / (YEAR_DAYS * 86400);
  const c = -nodalRate / (1.5 * n * J2 * (EARTH_RADIUS_KM / a) ** 2);
  return Math.acos(c) / deg;
}

export function periodMinutes(altitudeKm: number) {
  const a = EARTH_RADIUS_KM + altitudeKm;
  return (2 * Math.PI * Math.sqrt(a ** 3 / MU)) / 60;
}

/** Solar declination in degrees, day of year 1..365 (sine approximation). */
export function declinationDeg(dayOfYear: number) {
  return OBLIQUITY * Math.sin((2 * Math.PI * (dayOfYear - 80)) / 365);
}

/**
 * Beta angle: angle between the Sun direction and the orbit plane. For a
 * dawn-dusk orbit with the node at 18:00 it reduces to asin(sin(i + delta)).
 */
export function betaDeg(altitudeKm: number, dayOfYear: number) {
  const i = ssoInclinationDeg(altitudeKm);
  return Math.asin(Math.sin((i + declinationDeg(dayOfYear)) * deg)) / deg;
}

/** Beta below which the orbit passes through Earth's shadow. */
export function criticalBetaDeg(altitudeKm: number) {
  return Math.asin(EARTH_RADIUS_KM / (EARTH_RADIUS_KM + altitudeKm)) / deg;
}

/** Share of each orbit spent in Earth's cylindrical shadow. */
export function eclipseFraction(altitudeKm: number, beta: number) {
  const h = altitudeKm;
  const a = EARTH_RADIUS_KM + h;
  if (Math.abs(beta) >= criticalBetaDeg(h)) return 0;
  const x = Math.sqrt(h * h + 2 * EARTH_RADIUS_KM * h) / (a * Math.cos(beta * deg));
  return Math.acos(Math.min(1, x)) / Math.PI;
}

export interface SunlightResult {
  inclination: number;
  period: number;
  beta: number;
  criticalBeta: number;
  eclipseFraction: number;
  eclipseMinutes: number;
  /** Average share of the year in shadow. */
  annualShadow: number;
  /** First and last day of the eclipse season, or null if none. */
  season: [number, number] | null;
  maxEclipseMinutes: number;
}

export function sunlight(altitudeKm: number, dayOfYear: number): SunlightResult {
  const period = periodMinutes(altitudeKm);
  const beta = betaDeg(altitudeKm, dayOfYear);
  const f = eclipseFraction(altitudeKm, beta);
  let sum = 0;
  let first = -1;
  let last = -1;
  let max = 0;
  for (let d = 1; d <= 365; d++) {
    const fd = eclipseFraction(altitudeKm, betaDeg(altitudeKm, d));
    sum += fd;
    if (fd > 0) {
      if (first < 0) first = d;
      last = d;
    }
    max = Math.max(max, fd);
  }
  return {
    inclination: ssoInclinationDeg(altitudeKm),
    period,
    beta,
    criticalBeta: criticalBetaDeg(altitudeKm),
    eclipseFraction: f,
    eclipseMinutes: f * period,
    annualShadow: sum / 365,
    season: first > 0 ? [first, last] : null,
    maxEclipseMinutes: max * period,
  };
}

export function dayLabel(dayOfYear: number) {
  const d = new Date(Date.UTC(2027, 0, dayOfYear));
  return d.toLocaleString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}
