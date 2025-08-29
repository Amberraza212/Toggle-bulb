import { useState } from "react";
import "./App.css";

function App() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="app">
      <h1>💡 Bulb Toggle</h1>
      <div className="bulb-container">
        <div className={`bulb ${isOn ? "on" : "off"}`} />
      </div>
      <button onClick={() => setIsOn(!isOn)}>
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}

export default App;