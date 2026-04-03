import "./App.css";
import { useState } from "react";
import MoodForm from "./components/MoodForm";
import Dashboard from "./components/Dashboard";

function App() {
  const [energyData, setEnergyData] = useState([3, 5, 2, 4]);

  return (
    <div>
      <h1>Human-Aware Coding Dashboard</h1>

      <div className="container">
        <div className="card">
          <MoodForm setEnergyData={setEnergyData} />
        </div>

        <div className="card">
          <Dashboard energyData={energyData} />
        </div>
      </div>
    </div>
  );
}

export default App;