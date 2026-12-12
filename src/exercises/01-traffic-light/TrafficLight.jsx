import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [isOn, setIsOn] = useState("red");
  const messages = {
    red: "멈추세요!",
    yellow: "주의하세요!",
    green: "출발하세요!",
  };

  function changeIsOn() {
    setIsOn(prev => {
      if (prev === "red") return "yellow";
      if (prev === "yellow") return "green";
      return "red";
    });
  }

  function resetIsOn() {
    setIsOn("red");
  }

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${isOn === "red" ? "active" : ""}`}></div>
        <div className={`light yellow ${isOn === "yellow" ? "active" : ""}`}></div>
        <div className={`light green ${isOn === "green" ? "active" : ""}`}></div>
      </div>

      <p className={`message ${isOn}`}>{messages[isOn]}</p>

      <div className="actions">
        <button type="button" onClick={changeIsOn}>신호 변경하기</button>
        <button type="button" onClick={resetIsOn}>초기화</button>
      </div>
    </main>
  );
}

export default TrafficLight;
