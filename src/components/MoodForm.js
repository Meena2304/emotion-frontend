import { useState } from "react";

function MoodForm({ setEnergyData }) {
  const [mood, setMood] = useState("");
  const [energy, setEnergy] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    let value = 3;

    if (energy === "high") value = 5;
    else if (energy === "medium") value = 3;
    else if (energy === "low") value = 2;

    // update chart data
    setEnergyData((prev) => [...prev.slice(1), value]);
  };

  return (
    <div>
      <h2>Enter Your Mood</h2>

      <form onSubmit={handleSubmit}>
        <select onChange={(e) => setMood(e.target.value)}>
          <option value="">Select Mood</option>
          <option value="happy">Happy</option>
          <option value="frustrated">Frustrated</option>
          <option value="tired">Tired</option>
        </select>

        <select onChange={(e) => setEnergy(e.target.value)}>
          <option value="">Energy Level</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default MoodForm;