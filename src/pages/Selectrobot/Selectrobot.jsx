
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { RobotContext } from "../../RobotContext";
import { robotsData } from "../robotData";
import "./selectrobot.css";

function Selectrobot() {
  const navigate = useNavigate();
  const { selectRobot, selectedRobot } = useContext(RobotContext);

  const bots = ['Bot 1', 'Bot 2', 'Bot 3', 'Bot 4'];

  const handleSelectRobot = (botName) => {
    selectRobot(botName);
    navigate("/pet");
  };

  return (
    <div className="container">
      <h1>Choose your robot</h1>
      
      <div className="robot-preview">
        {(() => {
          const previewKey = selectedRobot || 'Bot 1';
          const preview = robotsData[previewKey];
          return (
            preview && (
              <>
                <img src={preview.image} alt={preview.name} className="robot-preview-image" />
                <p className="bot-name">{preview.name}</p>
              </>
            )
          );
        })()}
      </div>

      <div className="quick-select-buttons">
        {bots.map((bot) => (
          <button
            key={bot}
            className="button quick-select"
            onClick={() => handleSelectRobot(bot)}
          >
            {bot}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Selectrobot;