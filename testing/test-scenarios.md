# Test Scenarios

All scenarios below are **simulated** and verified via automated Vitest suites (`smartdrive-3d/backend/tests/` and `smartdrive-3d/frontend/src/tests/`) and live REST/WebSocket checks.

## Overtaking Safety Assessment Scenarios
1. **Controlled Safe Overtaking:** 5-lane road, ego in Lane 2 at `80 km/h`, lead vehicle in Lane 2 at `45 km/h` (`20 m` ahead), Lane 1 clear, alert driver $\to$ `ADVISABLE`.
2. **Passing Lane Occupied (Nearby):** Adjacent vehicles in Lanes 1 and 3 alongside ego $\to$ `BLOCKED`.
3. **Passing Lane Occupied (Distant Non-Conflicting):** Vehicle `110 m` ahead in Lane 1 at `24 m/s` $\to$ `ADVISABLE`.
4. **Insufficient Forward Distance:** Visibility restricted to `45 m` ($< D_{\text{required}}$) $\to$ `NOT ADVISED`.
5. **Approaching Oncoming Vehicle:** Opposite-direction vehicle `95 m` ahead in passing lane $\to$ `BLOCKED`.
6. **Narrow Road:** Lane width `2.3 m` ($< 2.95\text{ m}$ required lateral clearance) $\to$ `BLOCKED`.
7. **Single-Lane Road:** `laneCount = 1`, no passing lane available $\to$ `BLOCKED`.
8. **Driver Drowsiness / Microsleep:** `driverCondition = 'DROWSY'` under otherwise clear road $\to$ `NOT ADVISED`.
9. **Obstacle in Passing Path:** Roadblock (`width = 2.0 m`) in passing lane at `40 m` $\to$ `BLOCKED`.
10. **No Leading Vehicle:** Rear and adjacent vehicles present, ego lane ahead empty $\to$ `NOT ADVISED`.

## Dynamic Traffic & Collision Scenarios
- **Independent Speeds Across 5 Lanes:** All 9 traffic vehicles initialize with distinct speeds across Lanes 1–5.
- **Car-Following Deceleration:** Faster sedan approaching a slower truck in Lane 5 decelerates smoothly.
- **Dynamic Recommendation Transition:** Adding a fast rear vehicle (`36 m/s`) in the clear passing lane transitions `ADVISABLE` $\to$ `BLOCKED`.
- **Lead Braking & Tailgating:** Triggers `CAUTION`/`DANGER` transitions, WebSocket events, and SQLite persistence.
