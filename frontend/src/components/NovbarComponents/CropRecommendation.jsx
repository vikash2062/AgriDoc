import { useState } from "react";
import CropForm from "./Crop/CropForm";
import Result from "./Crop/Result";
// import "./CropRecommendation.css";

function CropRecommendation() {
  const [result, setResult] = useState("");

  return (
    <div className="container">
      <CropForm setResult={setResult} />
      <Result result={result} />
    </div>
  );
}

export default CropRecommendation;
