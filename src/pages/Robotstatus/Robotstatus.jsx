
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { RobotContext } from "../../RobotContext";
import { robotsData } from "../robotData";
import "./robotstatus.css";

function Robotstatus() {
  const navigate = useNavigate();
  const { selectedRobot, energyLevels, rechargeRobot, drainEnergy } = useContext(RobotContext);

  if (!selectedRobot) {
    return (
      <div className="container">
        <h1>Bot Energy Level</h1>
        <div className="status-list">
          <p className="no-robot">Please select a robot first!</p>
        </div>
        <button className="button" onClick={() => navigate("/select")}>
          Select a Robot
        </button>
      </div>
    );
  }

  const currentEnergy = energyLevels[selectedRobot] || 0;
  const energyPercentage = (currentEnergy / 100) * 100;
  const robotImage = robotsData[selectedRobot]?.image;

  return (
    <div className="container">
      <h1>Bot Energy Level</h1>
      <div className="status-list">
        <div className="robot-info">
          {robotImage && (
            <img 
              src={robotImage} 
              alt={selectedRobot}
              className="robot-display-image"
            />
          )}

          <div className="robot-details">
            <h2>{selectedRobot}</h2>
            <div className="energy-bar-container">
              <div className="energy-bar" style={{ width: `${energyPercentage}%` }}></div>
            </div>
            <p className="energy-text">{currentEnergy}%</p>
          </div>
        </div>

        <div className="interaction-buttons">
          <button className="action-button recharge" onClick={rechargeRobot}>
            ⚡ Recharge (+20%)
          </button>
          <button className="action-button drain" onClick={drainEnergy}>
            🎮 Interact (-10%)
          </button>
        </div>
      </div>

      {/* Navigation buttons removed per request */}
    </div>
  );
}

export default Robotstatus;