/**
 * Extracted from smartdrive-3d/backend/src/overtaking/OvertakingAssessor.ts
 * 2-Phase Overtaking Kinematic Model & Lateral Clearance Check.
 */

const PASS_ACCELERATION_MS2 = 1.5;
const MAX_PASS_SPEED_MS = 36.1; // 130 km/h
const RETURN_HEADWAY_S = 0.6;
const MIN_RETURN_GAP_M = 8.0;
const LANE_CHANGE_OVERHEAD_S = 1.2;
const LATERAL_MARGIN_PER_SIDE_M = 0.55;

export function computeOvertakingKinematics(
  egoSpeed: number,
  leadSpeed: number,
  leadDistance: number,
  egoLength: number,
  leadLength: number
) {
  const safeReturnGapM = Math.max(MIN_RETURN_GAP_M, leadSpeed * RETURN_HEADWAY_S);
  const dRel = leadDistance + leadLength + egoLength + safeReturnGapM;
  const vCap = Math.min(MAX_PASS_SPEED_MS, Math.max(egoSpeed + 4.0, leadSpeed + 6.0));
  const a = PASS_ACCELERATION_MS2;

  let tMove = 0;
  let dGround = 0;

  if (vCap <= egoSpeed + 0.1) {
    const relV = Math.max(0.5, egoSpeed - leadSpeed);
    tMove = dRel / relV;
    dGround = egoSpeed * tMove;
  } else {
    const tAcc = (vCap - egoSpeed) / a;
    const dRelAcc = (egoSpeed - leadSpeed) * tAcc + 0.5 * a * tAcc * tAcc;

    if (dRelAcc >= dRel) {
      const b = egoSpeed - leadSpeed;
      tMove = (-b + Math.sqrt(Math.max(0, b * b + 2 * a * dRel))) / a;
      dGround = egoSpeed * tMove + 0.5 * a * tMove * tMove;
    } else {
      const dGroundAcc = egoSpeed * tAcc + 0.5 * a * tAcc * tAcc;
      const tConst = (dRel - dRelAcc) / Math.max(0.5, vCap - leadSpeed);
      tMove = tAcc + tConst;
      dGround = dGroundAcc + vCap * tConst;
    }
  }

  const estimatedOvertakingTimeS = Number((tMove + LANE_CHANGE_OVERHEAD_S).toFixed(2));
  const avgSpeed = tMove > 0 ? dGround / tMove : egoSpeed;
  const requiredPassingDistanceM = Number(
    (dGround + avgSpeed * (LANE_CHANGE_OVERHEAD_S * 0.5)).toFixed(2)
  );

  return { safeReturnGapM, estimatedOvertakingTimeS, requiredPassingDistanceM };
}

export function hasRequiredLateralClearance(
  egoWidthM: number,
  laneWidthM: number,
  obstacleEncroachmentM = 0
): boolean {
  const required = egoWidthM + 2 * LATERAL_MARGIN_PER_SIDE_M;
  const available = Math.max(0, laneWidthM - obstacleEncroachmentM);
  return available >= required;
}
