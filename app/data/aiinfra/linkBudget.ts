/**
 * Geometric link budget for two satellites, Gaussian-beam model.
 *
 * Status: PRELIMINARY. Checked independently against a separate calculation
 * and against the far-field approximation, but not yet reviewed by an optical
 * engineer.
 *
 * What it includes: beam spreading by diffraction, clipping at the transmit
 * aperture, and the share of light a receiver aperture collects when the beam
 * is perfectly centered.
 *
 * What it leaves out on purpose: pointing error, optics and coupling losses,
 * detector sensitivity, and the diffraction rings caused by clipping. It is a
 * geometric picture, not a link design, and it says nothing about how a link
 * is acquired or held.
 */

export const ASSUMPTIONS = {
  /** Wavelength, metres (1550 nm, the telecom C-band). */
  wavelength: 1.55e-6,
  /** Transmit and receive aperture diameter, metres. */
  aperture: 0.1,
  /** Beam waist radius at the transmitter, metres. An assumption; see note. */
  waist: 0.045,
};

export const WAIST_NOTE =
  "The waist radius is an assumption. Between 3.5 and 5 cm the 2,000 km loss moves by about 1.5 dB and the beam diameter ranges from about 39 to 56 m.";

export interface LinkResult {
  distance: number;
  rayleighRange: number;
  beamDiameter: number;
  /** Share of transmitted power that leaves the transmit aperture. */
  transmitShare: number;
  /** Share of the arriving beam that the receive aperture catches. */
  receiveShare: number;
  /** Product of the two. */
  totalShare: number;
  lossDb: number;
  /** Far-field approximation for comparison, capped at 0 dB. */
  farFieldDb: number;
  regime: "near field" | "transition" | "far field";
}

export function linkBudget(distance: number, a = ASSUMPTIONS): LinkResult {
  const { wavelength: lam, aperture: D, waist: w0 } = a;
  const r = D / 2;
  const zR = (Math.PI * w0 * w0) / lam;
  const w = w0 * Math.sqrt(1 + (distance / zR) ** 2);
  const transmitShare = 1 - Math.exp((-2 * r * r) / (w0 * w0));
  const receiveShare = 1 - Math.exp((-2 * r * r) / (w * w));
  const totalShare = transmitShare * receiveShare;
  const farField = ((Math.PI * D * D) / (4 * lam * distance)) ** 2;
  const regime =
    distance < zR ? "near field" : distance < 10 * zR ? "transition" : "far field";
  return {
    distance,
    rayleighRange: zR,
    beamDiameter: 2 * w,
    transmitShare,
    receiveShare,
    totalShare,
    lossDb: -10 * Math.log10(totalShare),
    farFieldDb: -10 * Math.log10(Math.min(1, farField)),
    regime,
  };
}

/** Slider maps 0..1000 to 100 m .. 4,000 km on a log scale. */
export const MIN_DISTANCE = 100;
export const MAX_DISTANCE = 4_000_000;

export function sliderToDistance(v: number) {
  const t = v / 1000;
  return MIN_DISTANCE * (MAX_DISTANCE / MIN_DISTANCE) ** t;
}

export function distanceToSlider(d: number) {
  return Math.round((1000 * Math.log(d / MIN_DISTANCE)) / Math.log(MAX_DISTANCE / MIN_DISTANCE));
}

export function formatDistance(m: number) {
  if (m < 1000) return `${Math.round(m)} m`;
  const km = m / 1000;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km).toLocaleString("en-US")} km`;
}

export function formatLength(m: number) {
  if (m < 1) return `${(m * 100).toFixed(1)} cm`;
  if (m < 10) return `${m.toFixed(2)} m`;
  return `${Math.round(m)} m`;
}

export function formatShare(x: number) {
  if (x >= 0.01) return `${(x * 100).toFixed(1)}%`;
  if (x >= 0.0001) return `${(x * 100).toFixed(3)}%`;
  return `${(x * 100).toPrecision(2)}%`;
}
