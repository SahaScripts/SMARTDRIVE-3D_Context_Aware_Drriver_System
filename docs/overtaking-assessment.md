# Context-Aware Overtaking Assessment

![Overtaking Decision Flow](../diagrams/overtaking-decision-flow.png)

## 1. Leading Vehicle Detection
Selects the closest same-direction vehicle strictly in `ourVehicle.lane` ahead of the ego vehicle ($0.5\text{ m} < y \le 120\text{ m}$), preventing rear or adjacent-lane vehicles from being misclassified.

## 2. Lateral Clearance & Vehicle Dimensions
$$\text{requiredLateralClearance} = W_{\text{ego}} + 2 \times 0.55\text{ m} = 1.85 + 1.10 = 2.95\text{ m}$$
$$\text{availableLateralClearance} = \max(0,\; W_{\text{lane}} - W_{\text{obstacle}})$$

## 3. 2-Phase Overtaking Kinematics
- **Safe Return Gap:** $d_{\text{return}} = \max(8.0\text{ m},\; 0.6 \cdot v_{\text{lead}})$
- **Relative Passing Distance:** $D_{\text{rel}} = d_{\text{lead}} + L_{\text{lead}} + L_{\text{ego}} + d_{\text{return}}$
- **2-Phase Velocity Profile:** Accelerates at $a_{\text{pass}} = 1.5\text{ m/s}^2$ up to $v_{\text{cap}} = \min(36.1\text{ m/s},\; \max(v_0 + 4.0,\; v_{\text{lead}} + 6.0))$, then cruises at $v_{\text{cap}}$ if needed, plus $1.2\text{ s}$ lane-change transition overhead.

## 4. Per-Lane Trajectory & Decision Hierarchy
Each candidate passing lane is evaluated for alongside occupation, fast-approaching rear vehicles, distant non-conflicting vehicles, oncoming traffic (accounting for distance travelled by oncoming traffic during $t_{\text{overtake}}$), and static obstacles:
- **`BLOCKED`**: Single-lane road, insufficient lateral clearance, physical obstruction, close oncoming conflict, or pothole hazard.
- **`NOT ADVISED`**: No leading vehicle, driver impaired (`DROWSY` / `CRITICAL_MICROSLEEP`), insufficient forward distance / road curvature, or tight oncoming margin.
- **`ADVISABLE`**: Valid lead vehicle, clear passing lane, sufficient clearance and forward distance, and alert driver.
