function Scoreboard({
  runs,
  wickets,
  streak,
  timeLeft,
  gameOver
}) {
  return (
    <>
      <h2>Runs: {runs}</h2>
      <h2>Wickets: {wickets}/3</h2>
      <h3>🔥 Streak: {streak}</h3>

      {!gameOver && (
        <h3>⏱ Time Left: {timeLeft}</h3>
      )}
    </>
  );
}

export default Scoreboard;