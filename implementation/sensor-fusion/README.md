# Adaptive Sensor Fusion Excerpt

Extracted from `legacy_baremetal_os/sensor_fusion.py`:

- **`weighted-fusion-example.py`**: Dynamically adjusts sensor fusion weights across **GPS**, **OBD-II**, and **IMU** based on GPS Horizontal Dilution of Precision (**HDOP**):
  - `HDOP <= 2.0` (`HIGH` reliability): GPS `0.40`, OBD-II `0.40`, IMU `0.20`
  - `2.0 < HDOP <= 5.0` (`MEDIUM` reliability): GPS `0.25`, OBD-II `0.45`, IMU `0.30`
  - `HDOP > 5.0` (`LOW` reliability): GPS `0.10`, OBD-II `0.60`, IMU `0.30`
