# SMARTDRIVE 3D Simulation Engine

![Simulation Architecture](../diagrams/simulation-architecture.png)

## Authoritative 10 Hz Backend Loop (`SimulationEngine.ts`)
- **Ego Vehicle (`OurVehicle`):** $L = 4.6\text{ m}$, $W = 1.85\text{ m}$, smooth lateral lane-alignment across Lanes 1–5, cruise control, normal braking ($-4.5\text{ m/s}^2$), and emergency braking ($-12.0\text{ m/s}^2$).
- **Dynamic Independent Traffic AI:** 9 surrounding vehicles across 4 vehicle types (`truck`, `suv`, `sedan`, `sport`), each with independent `minSpeed`, `maxSpeed`, `maxAccel`, `maxDecel`, and `followingDistance`:
  - **Car-Following Spacing:** Vehicles automatically decelerate when approaching a slower vehicle in the same lane.
  - **Staggered Cruise Variation:** Individual vehicles periodically vary their target speed within their type envelope.
- **Real-Time Telemetry Sync (`SocketServer.ts`):** Broadcasts `simulation:state`, `vehicles:update`, `warning:triggered`, and `warning:cleared` to the React Three Fiber frontend.
