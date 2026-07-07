function Controls({ answered, handleShot }) {
  const buttonStyle = {
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <button
        disabled={answered}
        onClick={() => handleShot("leave")}
        style={buttonStyle}
      >
        Leave (A)
      </button>

      <button
        disabled={answered}
        onClick={() => handleShot("straight drive")}
        style={buttonStyle}
      >
        Straight Drive (S)
      </button>

      <button
        disabled={answered}
        onClick={() => handleShot("pull shot")}
        style={buttonStyle}
      >
        Pull Shot (D)
      </button>
    </div>
  );
}

export default Controls;