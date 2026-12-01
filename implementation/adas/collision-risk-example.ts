/**
 * Extracted from smartdrive-3d/backend/src/distance/DistanceCalculator.ts
 * and smartdrive-3d/backend/src/warning/WarningEngine.ts
 */

export type SafetyStatus = 'SAFE' | 'CAUTION' | 'DANGER';

export function calculateTTC(
  dy: number,
  relativeVelocity: number,
  direction: 'same' | 'opposite'
): number | null {
  if (direction === 'opposite') {
    const closingSpeed = Math.abs(relativeVelocity);
    return closingSpeed > 0.1 && dy > 0 ? dy / closingSpeed : null;
  }

  if (dy > 0.5) {
    const closingSpeed = -relativeVelocity; // targetSpeed - ourSpeed < 0 => closing in
    if (closingSpeed > 0.2) {
      const ttc = dy / closingSpeed;
      return ttc >= 0 && ttc <= 60.0 ? Number(ttc.toFixed(2)) : null;
    }
  } else if (dy < -0.5) {
    const closingSpeed = relativeVelocity; // rear vehicle faster than ego
    if (closingSpeed > 0.2) {
      const ttc = Math.abs(dy) / closingSpeed;
      return ttc >= 0 && ttc <= 60.0 ? Number(ttc.toFixed(2)) : null;
    }
  }
  return null;
}

export function evaluateSafetyWithHysteresis(
  distance: number,
  ttc: number | null,
  previousState: SafetyStatus,
  isSameLane: boolean,
  dangerDist = 5.0,
  cautionDist = 10.0,
  ttcThreshold = 2.5
): SafetyStatus {
  if (!isSameLane) {
    const sideHyst = 0.1;
    const dThresh = previousState === 'DANGER' ? 0.5 + sideHyst : 0.5;
    const cThresh = previousState === 'CAUTION' ? 1.0 + sideHyst : 1.0;
    if (distance <= dThresh) return 'DANGER';
    if (distance <= cThresh) return 'CAUTION';
    return 'SAFE';
  }

  const frontHyst = 0.5;
  const dThresh = previousState === 'DANGER' ? dangerDist + frontHyst : dangerDist;
  const cThresh = previousState === 'CAUTION' ? cautionDist + frontHyst : cautionDist;

  if (distance <= dThresh || (ttc !== null && ttc <= ttcThreshold && distance <= cautionDist)) {
    return 'DANGER';
  }
  if (distance <= cThresh || (ttc !== null && ttc <= ttcThreshold * 1.8 && distance <= cautionDist * 1.2)) {
    return 'CAUTION';
  }
  return 'SAFE';
}
