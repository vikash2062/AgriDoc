import "./Result.css";

export default function Result({ result }) {
  if (!result) return null;

  return (
    <div className="result-wrapper">
      <div className="result-card">
        <h2>🌱 Crop Recommendation Result</h2>

        <div className="result-box">
          <span className="check">✅</span>
          <p>
            Recommended Crop:
            <strong> {result}</strong>
          </p>
        </div>

        <p className="note">
          This recommendation is based on soil nutrients, weather,
          and environmental conditions.
        </p>
      </div>
    </div>
  );
}
