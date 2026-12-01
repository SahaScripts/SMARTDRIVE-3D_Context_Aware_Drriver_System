# Project Overview

**SMARTDRIVE 3D** is an integrated Advanced Driver Assistance System (ADAS) and Operating Systems (OS) engineering project combining:
1. A **10 Hz authoritative Node.js + TypeScript ADAS backend** (`SimulationEngine`, `DistanceCalculator`, `WarningEngine`, `OvertakingAssessor`, `BoundedEventQueue`, SQLite persistence, and Socket.IO).
2. A **React Three Fiber 3D cockpit** displaying real-time highway physics, surrounding vehicle radar, proximity trends, and the **Context-Aware Overtaking Advisor**.
3. A **bare-metal IA-32 OS kernel** (`100 Hz` PIT timer, cooperative round-robin scheduler, atomic `xchgl` spinlocks, circular ring-buffer IPC).
4. **Python Computer Vision & Sensor Fusion modules** (PERCLOS eye-tracking, personalized `DriverBaseline` calibration, HDOP-weighted GPS/OBD-II/IMU speed fusion, and YOLOv8 monocular distance estimation).

### Scope & Simulation Boundaries
- SMARTDRIVE 3D is an **advisory and simulation platform**; it never actuates physical steering, throttle, or braking.
- Vehicle physics and road geometry in the 3D cockpit are simulated (`SIMULATED_3D_PHYSICS`), and DMS/road-context overrides (`driverCondition`, `visibilityDistanceM`, `obstacleInPassingPath`) are controllable via REST/WebSocket for deterministic evaluation.
