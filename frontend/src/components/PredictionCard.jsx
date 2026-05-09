const PredictionCard = ({ result }) => {
  if (!result) return null;
  return (
    <section className="card accent-card">
      <p className="eyebrow">AI prediction</p>
      <h2>{result.predicted_disease}</h2>
      <p>Confidence: {Math.round((result.confidence || 0) * 100)}%</p>
      <div className="pill-row">
        {(result.precautions || []).map((item) => <span className="pill" key={item}>{item}</span>)}
      </div>
    </section>
  );
};

export default PredictionCard;
