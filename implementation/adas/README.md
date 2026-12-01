# ADAS Collision Risk & Overtaking Assessment Excerpts

Extracted from `smartdrive-3d/backend/src/distance/DistanceCalculator.ts`, `warning/WarningEngine.ts`, and `overtaking/OvertakingAssessor.ts`:

- **`collision-risk-example.ts`**: Euclidean distance, longitudinal/lateral separation, Time-to-Collision (TTC), and hysteresis-based safety classification (`SAFE`, `CAUTION`, `DANGER`) with separate same-lane and side-lane thresholds.
- **`overtaking-assessment-example.ts`**: 2-phase accelerating/cruising overtaking kinematic model, lateral clearance calculation (`egoWidth + 2 * 0.55m`), and hierarchical `BLOCKED` / `NOT ADVISED` / `ADVISABLE` decision logic.
