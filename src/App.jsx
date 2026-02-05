import { RobotProvider } from './RobotContext';
import Digitalrobot from './pages/Digitalrobot/Digitalrobot';
import Robotstatus from './pages/Robotstatus/Robotstatus';
import Selectrobot from './pages/Selectrobot/Selectrobot';
import './App.css';

function App() {
  return (
    <RobotProvider>
      <div className="app-layout">
        <Digitalrobot />
        <Selectrobot />
        <Robotstatus />
      </div>
    </RobotProvider>
  );
}

export default App;
