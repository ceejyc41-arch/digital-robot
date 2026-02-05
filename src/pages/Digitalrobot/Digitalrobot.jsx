
import { useContext } from "react";
import { RobotContext } from "../../RobotContext";
import { robotsData } from "../robotData";
import "./digitalrobot.css";

function Digitalrobot() {
    const { selectedRobot } = useContext(RobotContext);
    const robot = selectedRobot ? robotsData[selectedRobot] : null;

    return (
        <div className="container">
            <h1>DIGITAL<br/>ROBOT</h1>
            {robot && (
                <>
                    <img src={robot.image} alt={robot.name} className="robot-image" />
                    <p className="selected-bot">Selected Bot: <strong>{selectedRobot}</strong></p>
                </>
            )}
        </div>
    )
}
export default Digitalrobot;