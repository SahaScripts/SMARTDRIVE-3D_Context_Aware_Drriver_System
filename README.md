# SMARTDRIVE 3D — Context-Aware Real-Time Driver Safety System with Personalized Baselines & Adaptive Sensor Fusion

> **Public Engineering Portfolio Repository**  
> This repository showcases the system architecture, engineering diagrams, technical documentation, selected source-code excerpts, and verified simulation screenshots of **SMARTDRIVE 3D**. The complete proprietary source codebase is maintained in a private repository.

![SMARTDRIVE 3D Main Dashboard](screenshots/main-dashboard.png)

---

## 1. Problem Statement
Conventional driver-assistance alerts rely on static distance thresholds and isolated sensors. They fail to adapt when GPS accuracy degrades, cannot distinguish justifiable evasive maneuvers (such as avoiding a pothole) from aggressive driving, and ignore multi-lane overtaking geometry, vehicle dimensions, and driver fatigue.

## 2. Project Objectives
1. Design a **bare-metal IA-32 OS kernel** (`100 Hz` PIT timer, cooperative round-robin scheduler, atomic spinlocks, ring-buffer IPC) and mirror those RTOS patterns in a **10 Hz Node.js/TypeScript** backend.
2. Monitor driver vigilance via **PERCLOS** eye-closure tracking and calibrate **personalized driver baselines**.
3. Fuse **GPS, OBD-II, and IMU** telemetry dynamically using **HDOP-weighted sensor fusion**.
4. Compute **Euclidean distance, relative velocity, and Time-to-Collision (TTC)** with hysteresis-based safety warnings (`SAFE`, `CAUTION`, `DANGER`).
5. Deliver an advisory-only **Context-Aware Overtaking Advisor** (`ADVISABLE`, `NOT ADVISED`, `BLOCKED`) integrated into an interactive **React Three Fiber 3D cockpit**.

---

## 3. Key Capabilities
- **Authoritative 10 Hz ADAS Engine:** Single-writer cyclic executive with bounded FIFO event queue and SQLite persistence.
- **Dynamic Multi-Vehicle Traffic AI:** 9 independent vehicles (`truck`, `suv`, `sedan`, `sport`) with vehicle-type acceleration/deceleration profiles and car-following spacing.
- **Context-Aware Overtaking Advisor:** 2-phase passing kinematics, lateral clearance margins (`egoWidth + 2 × 0.55 m`), per-lane trajectory evaluation, oncoming/obstacle checks, and driver alertness integration.
- **Bare-Metal IA-32 OS Kernel:** 100 Hz PIT timer interrupt, cooperative round-robin task scheduler, `xchgl` spinlocks, and circular ring-buffer IPC.
- **PERCLOS Driver Monitoring & HDOP Fusion:** Rolling-window eye-closure percentage, personalized baseline deviation, and adaptive GPS/OBD-II/IMU weighting.

---

## 4. System Architecture

![Overall System Architecture](diagrams/system-architecture.png)

See [docs/system-architecture.md](docs/system-architecture.md) and [diagrams/data-flow.png](diagrams/data-flow.png) for full component interactions.

---

## 5. Technical Architecture & Methodologies

### Operating System Implementation
- **Bare-Metal Kernel:** 100 Hz Intel 8253/8254 PIT timer (`timer.c` / `timer_interrupt.asm`), cooperative round-robin scheduler (`scheduler.c`), atomic `xchgl` spinlocks (`sync.c`), and spinlock-protected ring-buffer IPC (`ipc.c`).
- **Backend RTOS Patterns:** 10 Hz cyclic executive (`SimulationEngine`), bounded FIFO `BoundedEventQueue`, and immutable state snapshots.
- Deep dive: [docs/operating-system-design.md](docs/operating-system-design.md) | Diagram: [diagrams/os-kernel-architecture.png](diagrams/os-kernel-architecture.png)

### Driver Monitoring & Personalized Baselines
- Computes rolling **PERCLOS** (`closed_samples / window × 100%`) and consecutive closure duration (`>= 0.75s` Drowsy, `>= 1.5s` Critical Microsleep), paired with `DriverBaseline` calibration.
- Deep dive: [docs/driver-monitoring.md](docs/driver-monitoring.md) | Diagram: [diagrams/driver-monitoring-flow.png](diagrams/driver-monitoring-flow.png)

### Adaptive Sensor Fusion
- Dynamically adjusts **GPS / OBD-II / IMU** weights across `HIGH` (`HDOP <= 2.0`), `MEDIUM` (`<= 5.0`), and `LOW` (`> 5.0`) GPS reliability tiers.
- Deep dive: [docs/adaptive-sensor-fusion.md](docs/adaptive-sensor-fusion.md) | Diagram: [diagrams/sensor-fusion-architecture.png](diagrams/sensor-fusion-architecture.png)

### Collision Detection & Safety Assessment
- Computes Euclidean distance $d = \sqrt{\Delta x^2 + \Delta y^2}$, Time-to-Collision (TTC), and hysteresis-buffered transitions (`0.5 m` same-lane, `0.1 m` side-lane) to eliminate alert flickering.
- Deep dive: [docs/adas-safety-engine.md](docs/adas-safety-engine.md) | Diagram: [diagrams/collision-detection-flow.png](diagrams/collision-detection-flow.png)

### Context-Aware Overtaking Advisor
- Evaluates 2-phase passing kinematics ($a_{\text{pass}} = 1.5\text{ m/s}^2$, $d_{\text{return}} = \max(8.0\text{ m},\; 0.6 \cdot v_{\text{lead}})$), lateral clearance ($\ge 2.95\text{ m}$), per-lane trajectory conflicts, oncoming traffic, static obstacles, and driver alertness to emit **`ADVISABLE`**, **`NOT ADVISED`**, or **`BLOCKED`**.
- Deep dive: [docs/overtaking-assessment.md](docs/overtaking-assessment.md) | Diagram: [diagrams/overtaking-decision-flow.png](diagrams/overtaking-decision-flow.png)

| `ADVISABLE` (Clear Passing Corridor) | `NOT ADVISED` (Driver Drowsy) | `BLOCKED` (Single-Lane Road) |
| :---: | :---: | :---: |
| ![Advisable](screenshots/overtaking-advisor-advisable.png) | ![Not Advised](screenshots/overtaking-advisor-not-advised.png) | ![Blocked](screenshots/overtaking-advisor-blocked.png) |

### SMARTDRIVE 3D Simulation
- 5-lane React Three Fiber 3D cockpit synchronized via Socket.IO at 10 Hz with independent traffic speeds, surrounding radar, and live proximity trends.
- Deep dive: [docs/simulation-engine.md](docs/simulation-engine.md) | Diagram: [diagrams/simulation-architecture.png](diagrams/simulation-architecture.png)

---

## 6. Selected Implementation Highlights
Authentic code excerpts extracted from the private implementation:
- **Operating System:** [timer-interrupt-example.c](implementation/operating-system/timer-interrupt-example.c), [scheduler-example.c](implementation/operating-system/scheduler-example.c), [ipc-ring-buffer-example.c](implementation/operating-system/ipc-ring-buffer-example.c)
- **Driver Monitoring:** [perclos-calculation-example.py](implementation/driver-monitoring/perclos-calculation-example.py), [driver-state-assessment-example.py](implementation/driver-monitoring/driver-state-assessment-example.py)
- **Sensor Fusion:** [weighted-fusion-example.py](implementation/sensor-fusion/weighted-fusion-example.py)
- **ADAS & Overtaking:** [collision-risk-example.ts](implementation/adas/collision-risk-example.ts), [overtaking-assessment-example.ts](implementation/adas/overtaking-assessment-example.ts)
- **Simulation:** [vehicle-dynamics-example.ts](implementation/simulation/vehicle-dynamics-example.ts)

---

## 7. Technology Stack
- **Backend & Simulation:** TypeScript, Node.js, Express, Socket.IO, Zod, SQLite, Vitest
- **3D Cockpit & UI:** React 18, React Three Fiber, Three.js, Tailwind CSS, Recharts
- **Bare-Metal OS:** C, x86 NASM Assembly, GRUB
- **CV & Sensor Fusion:** Python, OpenCV, NumPy, SciPy, Pandas, Ultralytics YOLOv8

---

## 8. Testing & Validation
All **56 automated tests** (49 backend + 7 frontend) and live HTTP/WebSocket checks passed in the private implementation suite.  
See [testing/test-scenarios.md](testing/test-scenarios.md) and [testing/validation-results.md](testing/validation-results.md).

---

## 9. Limitations & Future Improvements
- **Simulated Inputs:** `smartdrive-3d` evaluates simulated 3D vehicle physics (`SIMULATED_3D_PHYSICS`) and controllable DMS/road-context overrides (`SIMULATED_DMS_STATE`) rather than live physical camera, LiDAR, or CAN-bus hardware.
- **Advisory Only:** The system never commands steering, throttle, or braking actuators.
- **Future Work:** Stream live webcam PERCLOS and YOLOv8 detections directly into the 3D backend over WebSocket.

---

## 10. Repository Structure
```text
├── README.md                  # Portfolio overview & engineering summary
├── LICENSE                    # MIT License (SahaScripts)
├── docs/                      # Detailed subsystem & architecture documentation
├── diagrams/                  # Mermaid (.mmd) sources & rendered PNG diagrams
├── implementation/            # Selected authentic code excerpts by subsystem
├── screenshots/               # Real captures from the running SMARTDRIVE 3D app
└── testing/                   # Simulated test scenarios & validation results
```

---

## 11. Private Implementation Reference & Author
- **Author:** [SahaScripts](https://github.com/SahaScripts)
- **Private Full-Source Repository:** Maintained privately by `SahaScripts` (this public repository contains curated architecture docs, diagrams, screenshots, and representative code excerpts).
