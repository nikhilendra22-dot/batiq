function Pitch({ ballY, ballX }) {
  return (
    <div className="pitch">

      {/* Sky */}
      <div
        style={{
          position: "absolute",
          top: 0,
          width: "100%",
          height: "90px",
          background: "linear-gradient(#87CEEB,#BDEFFF)"
        }}
      />

      {/* Pitch Strip */}
      <div className="pitch-strip"></div>

      {/* Crease */}
      <div
        style={{
          position: "absolute",
          bottom: "120px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "170px",
          borderTop: "3px solid white"
        }}
      />

      {/* Bowling Crease */}
      <div
        style={{
          position: "absolute",
          top: "110px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "170px",
          borderTop: "3px solid white"
        }}
      />

      {/* Bowler */}
      <div className="bowler">
        🏃
      </div>

      {/* Ball */}
      <div
        className="ball"
        style={{
          top: `${ballY}px`,
          left: ballX
        }}
      >
        🔴
      </div>

      {/* Stumps */}
      <div className="stumps">
        🪵
      </div>

      {/* Batsman */}
      <div className="batsman">
        🏏
      </div>

    </div>
  );
}

export default Pitch;