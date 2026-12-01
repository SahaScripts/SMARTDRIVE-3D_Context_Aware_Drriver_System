# Driver Monitoring System (DMS) Excerpts

Extracted from `legacy_python_adas/eye_tracker.py` and `legacy_baremetal_os/baseline.py` + `classifier.py`:

- **`perclos-calculation-example.py`**: Rolling-window Percentage of Eye Closure (PERCLOS), consecutive eye-closure duration, and blink-rate tracking.
- **`driver-state-assessment-example.py`**: Personalized `DriverBaseline` calibration and context-aware event classification (`POTHOLE AVOIDING`, `JUSTIFIABLE / DEFENSIVE`, `AGGRESSIVE`, `DEFENSIVE`, `NORMAL`).

> *Note: Illustrative excerpts; OpenCV Haar-cascade frame capture and GUI HUD rendering are omitted.*
