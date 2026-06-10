import { useState } from "react";
import { getCrop } from "./api";
import "./CropForm.css";

export default function CropForm({ setResult }) {
  const [input, setInput] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const fieldLabels = {
    N: "Nitrogen (N)",
    P: "Phosphorus (P)",
    K: "Potassium (K)",
    temperature: "Temperature (°C)",
    humidity: "Humidity (%)",
    ph: "Soil pH",
    rainfall: "Rainfall (mm)",
  };

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    const data = await getCrop(input);
    setResult(data.crop);
  };

  return (
    <div className="crop-form-wrapper">
      <div className="crop-card">
        <h2>🌾 Crop Recommendation</h2>
        <p className="subtitle">
          Enter soil & climate details to get the best crop suggestion
        </p>

        <div className="form-grid">
          {Object.keys(input).map((key) => (
            <div key={key} className="input-group">
              <label>{fieldLabels[key]}</label>
              <input
                type="number"
                name={key}
                placeholder={`Enter ${fieldLabels[key]}`}
                value={input[key]}
                onChange={handleChange}
              />
            </div>
          ))}
        </div>

        <button className="submit-btn" onClick={submit}>
          Recommend Crop
        </button>
      </div>
    </div>
  );
}
