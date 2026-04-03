import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
  } from "chart.js";
  
  import { Line } from "react-chartjs-2";
  
  ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);
  
  function Dashboard({ energyData }) {
    const data = {
      labels: ["Morning", "Afternoon", "Evening", "Night"],
      datasets: [
        {
          label: "Energy Levels",
          data: energyData,
          borderColor: "#38bdf8",
          backgroundColor: "#38bdf8",
        },
      ],
    };
  
    // 🔥 Smart Recommendations Logic
    const getInsight = () => {
      const max = Math.max(...energyData);
      const min = Math.min(...energyData);
  
      const maxIndex = energyData.indexOf(max);
      const minIndex = energyData.indexOf(min);
  
      const times = ["Morning", "Afternoon", "Evening", "Night"];
  
      let message = `🚀 Peak productivity: ${times[maxIndex]}\n`;
  
      if (max >= 5) {
        message += "⚡ You are highly productive — take on challenging tasks!";
      }
  
      if (min <= 2) {
        message += "\n😴 You seem low on energy — consider taking a break.";
      }
  
      if (times[minIndex] === "Night") {
        message += "\n🌙 Avoid coding late night for better health.";
      }
  
      return message;
    };
  
    return (
      <div style={{ width: "60%", margin: "auto", marginTop: "20px" }}>
        <h2>Circadian Rhythm Chart</h2>
  
        <Line data={data} />
  
        <h3 style={{ marginTop: "20px", color: "#38bdf8", whiteSpace: "pre-line" }}>
          {getInsight()}
        </h3>
      </div>
    );
  }
  
  export default Dashboard;