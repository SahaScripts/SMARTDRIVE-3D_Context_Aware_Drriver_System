# Adaptive Sensor Fusion

![Sensor Fusion Architecture](../diagrams/sensor-fusion-architecture.png)

## HDOP-Weighted Multi-Sensor Fusion (`sensor_fusion.py`)
Vehicle speed is fused across **GPS**, **OBD-II**, and **IMU** (Butterworth low-pass filtered) using weights that adapt dynamically to GPS Horizontal Dilution of Precision (**HDOP**):

$$v_{\text{fused}} = w_{\text{gps}} \cdot v_{\text{gps}} + w_{\text{obd}} \cdot v_{\text{obd}} + w_{\text{imu}} \cdot v_{\text{imu}}$$

| GPS HDOP | Reliability Tier | $w_{\text{gps}}$ | $w_{\text{obd}}$ | $w_{\text{imu}}$ |
| :--- | :--- | :--- | :--- | :--- |
| $\text{HDOP} \le 2.0$ | `HIGH` | `0.40` | `0.40` | `0.20` |
| $2.0 < \text{HDOP} \le 5.0$ | `MEDIUM` | `0.25` | `0.45` | `0.30` |
| $\text{HDOP} > 5.0$ | `LOW` | `0.10` | `0.60` | `0.30` |

### Engineering Rationale
When satellite geometry degrades (urban canyons, tunnels, high HDOP), the fusion engine shifts trust away from GPS (`0.40 -> 0.10`) onto wheel-speed OBD-II (`0.40 -> 0.60`) and inertial IMU (`0.20 -> 0.30`) without requiring manual reconfiguration.
