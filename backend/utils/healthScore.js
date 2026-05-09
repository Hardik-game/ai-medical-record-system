const severity = {
  dengue: 34,
  malaria: 30,
  tuberculosis: 38,
  pneumonia: 36,
  diabetes: 28,
  hypertension: 24,
  "heart attack": 55,
};

const calculateHealthScore = ({ symptoms = [], disease = "", previousRecords = [] }) => {
  const base = 92;
  const symptomPenalty = Math.min(symptoms.length * 4, 28);
  const diseasePenalty = severity[String(disease).toLowerCase()] || 18;
  const recurrencePenalty = Math.min(previousRecords.length * 2, 12);
  return Math.max(5, Math.min(100, base - symptomPenalty - diseasePenalty - recurrencePenalty));
};

module.exports = calculateHealthScore;
