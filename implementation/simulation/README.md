# SMARTDRIVE 3D Vehicle Dynamics & Traffic AI Excerpt

Extracted from `smartdrive-3d/backend/src/simulation/SimulationEngine.ts`:

- **`vehicle-dynamics-example.ts`**: Demonstrates vehicle-type-specific performance envelopes (`truck`, `suv`, `sedan`, `sport`), car-following deceleration behind slower same-lane vehicles, and smooth acceleration/deceleration integration at 10 Hz (`dt = 0.1 s`).
