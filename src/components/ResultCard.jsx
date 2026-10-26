import styles from "./ResultCard.module.css";
function ResultCard({ result, isLoading, error }) {
  // 1. Waiting for Azure
  if (isLoading) {
    return <p className={styles.loading}>Checking your car...</p>;
  }

  // 2. Something went wrong
  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  // 3. Nothing checked yet
  if (!result) {
    return null;
  }

  // 4. We have a result
  const confidence = Math.round(result.probability * 100);

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Vehicle type: {result.tagName}</h2>
      <p className={styles.confidence}>Confidence: {confidence}%</p>
    </div>
  );
}

export default ResultCard;
