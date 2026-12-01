"""
Extracted from legacy_baremetal_os/baseline.py and legacy_baremetal_os/classifier.py
Personalized driver baseline calibration and context-aware maneuver classification.
"""


class DriverBaseline:
    """Learns a driver's nominal acceleration, gyro, and speed profile."""

    def __init__(self):
        self.average_acceleration = 0.0
        self.average_gyro = 0.0
        self.average_speed = 0.0

    def calibrate(self, df):
        """Calibrate personalized baseline from the initial observation window."""
        self.average_acceleration = float(df["filtered_acceleration"].mean())
        self.average_gyro = float(df["filtered_gyro"].mean())
        self.average_speed = float(df["obd_speed"].mean())

    def get_deviation(self, acceleration: float) -> float:
        return abs(acceleration - self.average_acceleration)


def classify_event(acceleration: float, steering: float, context: dict, safety_ok: bool) -> str:
    """
    Context-aware classification: distinguishes justifiable evasive maneuvers
    (e.g., pothole or obstacle avoidance) from unprompted aggressive driving.
    """
    if context.get("pothole"):
        return "POTHOLE AVOIDING"
    if context.get("obstacle"):
        return "JUSTIFIABLE / DEFENSIVE"
    if not safety_ok or acceleration > 0.75:
        return "AGGRESSIVE"
    if abs(steering) > 25:
        return "DEFENSIVE" if context.get("road_type") == "curve" else "AGGRESSIVE"
    return "NORMAL"
