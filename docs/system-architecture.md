# System Architecture

![System Architecture](../diagrams/system-architecture.png)

## Component Layers
1. **OS & Scheduling Layer**:
   - In the bare-metal kernel, a 100 Hz PIT timer (`timer.c`) drives a cooperative round-robin scheduler (`scheduler.c`) across `SENSOR`, `SAFETY`, and `DISPLAY` tasks communicating via a spinlock-protected ring buffer (`ipc.c`, `sync.c`).
   - In the Node.js backend, a 10 Hz cyclic executive (`SimulationEngine`) updates all entities atomically per tick and enqueues state-transition events into a bounded FIFO queue (`BoundedEventQueue`).
2. **Perception & Fusion Layer (Python Modules)**:
   - `eye_tracker.py` computes rolling PERCLOS and consecutive eye-closure duration.
   - `sensor_fusion.py` fuses GPS, OBD-II, and IMU speeds dynamically using GPS HDOP weights.
   - `baseline.py` calibrates per-driver acceleration, gyro, and speed baselines.
3. **Authoritative ADAS Engine (`smartdrive-3d/backend`)**:
   - `DistanceCalculator` computes Euclidean distance $d = \sqrt{\Delta x^2 + \Delta y^2}$, longitudinal/lateral separation, relative velocity, and Time-to-Collision (TTC).
   - `WarningEngine` evaluates `SAFE` / `CAUTION` / `DANGER` with hysteresis deadbands to prevent alert flickering.
   - `OvertakingAssessor` evaluates 2-phase passing kinematics, lateral clearance, per-lane trajectory conflicts, and driver alertness.
4. **Presentation Layer (`smartdrive-3d/frontend`)**:
   - Receives `simulation:state` and `vehicles:update` over Socket.IO at 10 Hz and renders `HighwayScene`, `NearbyVehiclesPanel`, `OvertakingPanel`, and `DistanceGraph`.

![Data Flow](../diagrams/data-flow.png)
