import styles from "./ResultCard.module.css";
function ResultCard({ result, isLoading, error }) {
  // 1. Waiting for Azure
  if (isLoading) {
    return <p className="result-card">Checking your car...</p>;
  }

  // 2. Something went wrong
  if (error) {
    return <p className="result-card error">{error}</p>;
  }

  // 3. Nothing checked yet
  if (!result) {
    return null;
  }

  // 4. We have a result
  const confidence = Math.round(result.probability * 100);

  return (
    <div className="result-card">
      <h2>Vehicle type: {result.tagName}</h2>
      <p>Confidence: {confidence}%</p>
    </div>
  );
}

export default ResultCard;
