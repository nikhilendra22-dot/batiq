function ScenarioCard({ scenario }) {
  if (!scenario) return null;

  return (
    <div
      style={{
        background: "#334155",
        padding: "18px",
        borderRadius: "15px",
        marginBottom: "20px",
      }}
    >
      <p><b>Line:</b> {scenario.line}</p>
      <p><b>Length:</b> {scenario.length}</p>
      <p><b>Pace:</b> {scenario.pace}</p>
      <p><b>Swing:</b> {scenario.swing}</p>
    </div>
  );
}

export default ScenarioCard;