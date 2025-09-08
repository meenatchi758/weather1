import { useContext } from "react";
import { UnitContext } from "../context/UnitContext";

export default function ToggleUnit() {
  const { unit, toggleUnit } = useContext(UnitContext);
  return (
    <button onClick={toggleUnit}>
      Switch to {unit === "metric" ? "°F" : "°C"}
    </button>
  );
}
