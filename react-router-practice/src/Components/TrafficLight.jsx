import { useEffect, useState } from "react";
import "./TrafficLight.css";

const LIGHTS = {
  RED: "RED",
  YELLOW: "YELLOW",
  GREEN: "GREEN",
};

const DURATIONS = {
  RED: 4000,
  YELLOW: 1000,
  GREEN: 3000,
};

export default function TrafficLight() {
  const [currentLight, setCurrentLight] = useState(LIGHTS.RED);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentLight((prev) => {
        if (prev === LIGHTS.RED) return LIGHTS.YELLOW;
        if (prev === LIGHTS.YELLOW) return LIGHTS.GREEN;
        return LIGHTS.RED;
      });
    }, DURATIONS[currentLight]);

    return () => clearTimeout(timer); // cleanup
  }, [currentLight]);

  return (
    <div className="traffic-container">
      <div className={`light red ${currentLight === LIGHTS.RED ? "active" : ""}`} />
      <div
        className={`light yellow ${
          currentLight === LIGHTS.YELLOW ? "active" : ""
        }`}
      />
      <div
        className={`light green ${
          currentLight === LIGHTS.GREEN ? "active" : ""
        }`}
      />
    </div>
  );
}
