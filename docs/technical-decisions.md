# Key Technical Decisions & Engineering Tradeoffs

1. **Authoritative Backend vs. Client-Side Math:** All distance, TTC, hysteresis warning, and overtaking calculations run on the 10 Hz Node.js backend rather than in the React frontend, ensuring REST API, WebSocket, SQLite logs, and 3D visuals always agree on exact numbers.
2. **Hysteresis Deadbands on Warnings:** Adding `0.5 m` (same-lane) and `0.1 m` (side-lane) deadbands prevents rapid `SAFE <-> CAUTION` audio/UI flickering when vehicles hover near threshold boundaries.
3. **2-Phase Kinematic Model for Overtaking:** Replaced an initial constant-delta-v model (which produced unrealistic 466 m passing requirements at small speed differences) with a 2-phase acceleration + cruise kinematic model ($a = 1.5\text{ m/s}^2$) and speed-proportional return gap.
4. **Per-Lane Trajectory Evaluation:** Passing lanes are evaluated using predicted future separation rather than treating any vehicle in the lane as a blocker, allowing distant non-conflicting vehicles to be distinguished from alongside or fast-approaching threats.
5. **Advisory-Only Semantics:** The Overtaking Advisor never issues steering, throttle, or braking commands; missing or unreliable inputs fail conservatively to `NOT ADVISED` or `BLOCKED`.
