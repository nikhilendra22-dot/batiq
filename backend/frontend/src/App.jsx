import { useEffect, useState } from "react";
import "./styles/app.css";
import Scoreboard from "./components/Scoreboard";
//import ScenarioCard from "./components/ScenarioCard";
//import Controls from "./components/Controls";
import Pitch from "./components/Pitch";
import { getScenario } from "./services/api";
function App() {
  const [scenario, setScenario] = useState(null);
  const [result, setResult] = useState("");
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [streak, setStreak] = useState(0);
  const [difficulty, setDifficulty] = useState("Medium");
  const [timeLeft, setTimeLeft] = useState(5);
  const [answered, setAnswered] = useState(false);
  const [ballY, setBallY] = useState(40);
  const [gameOver, setGameOver] = useState(false);

  const getTimeByDifficulty = () => {
    if (difficulty === "Easy") return 8;
    if (difficulty === "Medium") return 5;
    return 3;
  };
const fetchScenario = async () => {
  if (gameOver) return;

  try {
    const data = await getScenario();

    setScenario(data);
    setResult("");
    setAnswered(false);
    setTimeLeft(getTimeByDifficulty());

    setBallY(40);

    setTimeout(() => {
      setBallY(220);
    }, 100);
  } catch (error) {
    console.error("Failed to fetch scenario:", error);
  }
};

  useEffect(() => {
    fetchScenario();
  }, [difficulty]);

  useEffect(() => {
    if (answered || gameOver) return;

    if (timeLeft === 0) {
      setResult("⏰ OUT! Too Slow!");
      setWickets((prev) => {
        const newWickets = prev + 1;

        if (newWickets >= 3) {
          setGameOver(true);
        }

        return newWickets;
      });

      setAnswered(true);
      setStreak(0);

      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, answered, gameOver]);

  const getTimingResult = () => {
    if (ballY >= 180 && ballY <= 230) return "PERFECT";
    if (ballY >= 140 && ballY <= 260) return "GOOD";
    return "LATE";
  };

  const handleShot = (shot) => {
    if (answered || gameOver) return;

    setAnswered(true);

    const timing = getTimingResult();

    if (shot === scenario.correct_shot) {
      let earnedRuns = 1;

      if (timing === "PERFECT") {
        earnedRuns = 4;
      } else if (timing === "GOOD") {
        earnedRuns = 2;
      }

      setRuns(runs + earnedRuns);

      setResult(
        `✅ ${timing} TIMING! +${earnedRuns} Runs`
      );

      setStreak(streak + 1);
    } else {
      setResult(
        `❌ OUT! Wrong shot. Correct: ${scenario.correct_shot}`
      );

      setWickets((prev) => {
        const newWickets = prev + 1;

        if (newWickets >= 3) {
          setGameOver(true);
        }

        return newWickets;
      });

      setStreak(0);
    }
  };

  const restartGame = () => {
    setRuns(0);
    setWickets(0);
    setStreak(0);
    setGameOver(false);
    fetchScenario();
  };

  const getBallPosition = () => {
    if (!scenario) return "50%";

    if (scenario.line.includes("off")) return "30%";
    if (scenario.line.includes("leg")) return "70%";

    return "50%";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #0f172a, #111827)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          background: "#1e293b",
          padding: "40px",
          borderRadius: "25px",
          width: "460px",
          boxShadow: "0 0 30px rgba(0,0,0,0.5)",
        }}
      >
        <h1 style={{ fontSize: "52px" }}>🏏 BatIQ</h1>

        <Scoreboard
  runs={runs}
  wickets={wickets}
  streak={streak}
  timeLeft={timeLeft}
  gameOver={gameOver}
/>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "10px",
            marginBottom: "20px",
            fontSize: "16px",
          }}
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        {gameOver ? (
          <>
            <h1 style={{ color: "#ef4444" }}>GAME OVER</h1>

            <h2>Your Score: {runs}</h2>

            <button
              onClick={restartGame}
              style={{
                marginTop: "20px",
                padding: "14px 24px",
                borderRadius: "12px",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "16px",
              }}
            >
              Restart Match
            </button>
          </>
        ) : (
          <>
           <Pitch
  ballY={ballY}
  ballX={getBallPosition()}
/>

            {scenario && (
              <>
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
                    Leave
                  </button>

                  <button
                    disabled={answered}
                    onClick={() => handleShot("straight drive")}
                    style={buttonStyle}
                  >
                    Straight Drive
                  </button>

                  <button
                    disabled={answered}
                    onClick={() => handleShot("pull shot")}
                    style={buttonStyle}
                  >
                    Pull Shot
                  </button>
                </div>

                <h2
                  style={{
                    marginTop: "20px",
                    minHeight: "60px",
                  }}
                >
                  {result}
                </h2>

                <button
                  onClick={fetchScenario}
                  style={{
                    marginTop: "10px",
                    padding: "14px 24px",
                    borderRadius: "12px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: "16px",
                  }}
                >
                  Next Ball
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

export default App;