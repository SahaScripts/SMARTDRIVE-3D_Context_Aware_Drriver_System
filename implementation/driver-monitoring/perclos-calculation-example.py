"""
Extracted from legacy_python_adas/eye_tracker.py
Computes PERCLOS (Percentage of Eye Closure over a rolling frame window),
consecutive eye-closure duration, and classifies driver vigilance state.
"""

import collections


def evaluate_driver_vigilance(
    closure_history: collections.deque,
    consecutive_closed_duration: float,
    face_detected: bool,
    no_face_duration: float,
) -> tuple[float, str, int]:
    """
    Args:
        closure_history: Rolling deque of booleans (True = eyes closed, False = open).
        consecutive_closed_duration: Continuous seconds eyes have remained closed.
        face_detected: Whether a driver face is currently tracked.
        no_face_duration: Continuous seconds without face detection.

    Returns:
        (perclos_percent, status_label, risk_level)
    """
    if len(closure_history) > 0:
        closed_samples = sum(1 for is_closed in closure_history if is_closed)
        perclos = (closed_samples / len(closure_history)) * 100.0
    else:
        perclos = 0.0

    # Hierarchical safety-state evaluation
    if not face_detected and no_face_duration > 1.8:
        return perclos, "DISTRACTED / NO FACE", 2
    if consecutive_closed_duration >= 1.5 or perclos >= 65.0:
        return perclos, "CRITICAL MICROSLEEP", 2
    if consecutive_closed_duration >= 0.75 or perclos >= 35.0:
        return perclos, "DROWSY / FATIGUE", 1

    return perclos, "ALERT", 0
