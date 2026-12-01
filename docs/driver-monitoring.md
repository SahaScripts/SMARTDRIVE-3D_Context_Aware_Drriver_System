# Driver Monitoring & Personalized Baselines

![Driver Monitoring Flow](../diagrams/driver-monitoring-flow.png)

## PERCLOS & Vigilance Assessment (`eye_tracker.py`)
The vision pipeline detects the driver's face and upper-face eye ROI using OpenCV Haar cascades, maintaining a rolling boolean deque (`closure_history`) of eye-closure samples:

$$\text{PERCLOS} = \frac{\sum \text{closed\_samples}}{|\text{closure\_history}|} \times 100\%$$

| Condition | Status | Risk Level |
| :--- | :--- | :--- |
| No face detected $> 1.8\text{ s}$ | `DISTRACTED / NO FACE` | `2` (Critical) |
| `consecutive_closed >= 1.5s` or `PERCLOS >= 65%` | `CRITICAL MICROSLEEP` | `2` (Critical) |
| `consecutive_closed >= 0.75s` or `PERCLOS >= 35%` | `DROWSY / FATIGUE` | `1` (Warning) |
| Otherwise | `ALERT` | `0` (Normal) |

## Personalized Driver Baseline (`baseline.py`)
`DriverBaseline.calibrate(df)` records each driver's nominal `average_acceleration` (from Butterworth-filtered IMU data), `average_gyro`, and `average_speed` (OBD-II) during an initial observation window, then evaluates `get_deviation(acceleration)` against personalized thresholds rather than one-size-fits-all limits.

## Context-Aware Event Classification (`classifier.py`)
`classify_event()` distinguishes justifiable defensive maneuvers (`POTHOLE AVOIDING`, `JUSTIFIABLE / DEFENSIVE` for obstacles, `DEFENSIVE` on curves) from unprompted `AGGRESSIVE` driving.
