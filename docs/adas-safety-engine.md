# ADAS Safety & Collision Detection Engine

![Collision Detection Flow](../diagrams/collision-detection-flow.png)

## Spatial & Kinematic Metrics (`DistanceCalculator.ts`)
For each target vehicle $(x_2, y_2, v_2, \text{dir})$ relative to the ego vehicle $(x_1, y_1, v_1)$:
- **Euclidean Distance:** $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
- **Longitudinal & Lateral Separation:** $|y_2 - y_1|$ and $|x_2 - x_1|$
- **Relative Velocity:**
  - Same direction: $v_{\text{rel}} = v_{\text{target}} - v_{\text{ego}}$
  - Opposite direction: $v_{\text{rel}} = -(v_{\text{target}} + v_{\text{ego}})$
- **Time-to-Collision (TTC):**
  - Target ahead ($dy > 0.5\text{ m}$): $\text{TTC} = \frac{dy}{-v_{\text{rel}}}$ if closing speed $> 0.2\text{ m/s}$
  - Target behind ($dy < -0.5\text{ m}$): $\text{TTC} = \frac{|dy|}{v_{\text{rel}}}$ if closing speed $> 0.2\text{ m/s}$
  - Returns `null` when distance is opening or speeds match.

## Hysteresis-Based Warning Classification (`WarningEngine.ts`)
- **Same Lane ($|dx| < 1.8\text{ m}$):** `DANGER` ($\le 5.0\text{ m}$ or $\text{TTC} \le 2.5\text{ s}$ within $10\text{ m}$), `CAUTION` ($\le 10.0\text{ m}$ or $\text{TTC} \le 4.5\text{ s}$ within $12\text{ m}$), with $0.5\text{ m}$ hysteresis deadband.
- **Side Lanes:** `DANGER` ($\le 0.5\text{ m}$), `CAUTION` ($\le 1.0\text{ m}$), with $0.1\text{ m}$ hysteresis deadband.
- **Transition-Only Events:** Emits `WarningEvent` only when `newStatus !== prevState`, preventing duplicate spam on recurring 10 Hz ticks.
