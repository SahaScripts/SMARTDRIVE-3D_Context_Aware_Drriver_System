"""
Extracted from legacy_baremetal_os/sensor_fusion.py
HDOP-weighted adaptive sensor fusion combining GPS, OBD-II, and IMU speed estimates.
"""


def calculate_weights(gps_hdop: float) -> tuple[float, float, float, str]:
    """Dynamically adapt sensor weights based on GPS signal reliability (HDOP)."""
    if gps_hdop <= 2.0:
        return 0.40, 0.40, 0.20, "HIGH"
    elif gps_hdop <= 5.0:
        return 0.25, 0.45, 0.30, "MEDIUM"
    else:
        return 0.10, 0.60, 0.30, "LOW"


def fuse_speed(gps_speed: float, obd_speed: float, imu_speed: float, gps_hdop: float):
    """Compute weighted fused vehicle speed and report reliability tier."""
    gps_w, obd_w, imu_w, reliability = calculate_weights(gps_hdop)
    fused_speed = gps_speed * gps_w + obd_speed * obd_w + imu_speed * imu_w
    return fused_speed, gps_w, obd_w, imu_w, reliability
