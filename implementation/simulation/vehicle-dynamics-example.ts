/**
 * Extracted from smartdrive-3d/backend/src/simulation/SimulationEngine.ts
 * Vehicle-type performance profiles, car-following spacing, and smooth speed regulation.
 */

export type VehicleType = 'truck' | 'suv' | 'sedan' | 'sport';

export const VEHICLE_PROFILES: Record<
  VehicleType,
  { minSpeed: number; maxSpeed: number; maxAccel: number; maxDecel: number; followingDistance: number }
> = {
  truck: { minSpeed: 11.0, maxSpeed: 22.5, maxAccel: 0.8, maxDecel: 2.2, followingDistance: 24.0 },
  suv: { minSpeed: 14.0, maxSpeed: 30.5, maxAccel: 1.6, maxDecel: 3.2, followingDistance: 18.0 },
  sedan: { minSpeed: 15.0, maxSpeed: 34.0, maxAccel: 2.2, maxDecel: 3.8, followingDistance: 15.0 },
  sport: { minSpeed: 18.0, maxSpeed: 40.0, maxAccel: 3.2, maxDecel: 4.5, followingDistance: 14.0 },
};

export interface SimVehicle {
  id: string;
  type: VehicleType;
  lane: number;
  y: number;
  length: number;
  speed: number;
  targetSpeed: number;
  acceleration: number;
}

export function stepVehicleSpeed(
  vehicle: SimVehicle,
  sameLaneAhead: SimVehicle[],
  dt: number
): void {
  const profile = VEHICLE_PROFILES[vehicle.type];
  let effectiveTarget = vehicle.targetSpeed;

  // Car-following safety spacing: decelerate behind slower traffic in the same lane
  for (const other of sameLaneAhead) {
    const gap = other.y - vehicle.y - other.length;
    if (gap > 0 && gap < profile.followingDistance && other.speed < effectiveTarget) {
      effectiveTarget = Math.max(profile.minSpeed, other.speed - 0.5);
    }
  }

  const diff = effectiveTarget - vehicle.speed;
  if (Math.abs(diff) > 0.08) {
    const rate = diff > 0 ? profile.maxAccel : -profile.maxDecel;
    vehicle.acceleration = rate;
    vehicle.speed = Math.max(0, vehicle.speed + rate * dt);
    if ((rate > 0 && vehicle.speed > effectiveTarget) || (rate < 0 && vehicle.speed < effectiveTarget)) {
      vehicle.speed = effectiveTarget;
      vehicle.acceleration = 0;
    }
  } else {
    vehicle.acceleration = 0;
  }
}
