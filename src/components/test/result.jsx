export default function Result({ score, totalScore, testType }) {
  const percent = Math.round((score / totalScore) * 100);

  const interpret = (testType, score) => {
    if (testType === "phq9") {
      if (score <= 4) return "Minimal depression";
      if (score <= 9) return "Mild depression";
      if (score <= 14) return "Moderate depression";
      if (score <= 19) return "Moderately severe depression";
      return "Severe depression";
    }
    if (testType === "mdi") {
      if (score <= 20) return "No depression";
      if (score <= 30) return "Mild depression";
      if (score <= 40) return "Moderate depression";
      return "Severe depression";
    }
    return "";
  };

  return (
    <div className="result">
      <h2>{testType.toUpperCase()} Results</h2>
      <p>Score: <strong>{score}</strong> / {totalScore}</p>
      <p>{interpret(testType, score)}</p>
      <p>{percent}%</p>
    </div>
  );
}
