
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const lines = [
  "outside off stump",
  "4th stump",
  "off stump",
  "middle stump",
  "leg stump",
  "outside leg stump"
];

const lengths = [
  "yorker",
  "full length",
  "good length",
  "short of length",
  "short ball",
  "full toss"
];

const paces = [
  "120 km/h",
  "130 km/h",
  "140 km/h",
  "145 km/h",
  "150 km/h"
];

const movements = [
  "none",
  "inswing",
  "outswing",
  "reverse swing",
  "off spin",
  "leg spin",
  "seam movement"
];

function decideShot(line, length) {

  if (
    line === "outside off stump" &&
    (length === "good length" || length === "short of length")
  ) {
    return {
      shot: "leave",
      explanation: "A disciplined leave is the safest option."
    };
  }

  if (length === "yorker") {
    return {
      shot: "defence",
      explanation: "A yorker should usually be defended."
    };
  }

  if (length === "full length") {

    if (line === "middle stump")
      return {
        shot: "straight drive",
        explanation: "Excellent ball for a straight drive."
      };

    if (line === "off stump")
      return {
        shot: "cover drive",
        explanation: "Classic cover drive opportunity."
      };

    if (line === "leg stump")
      return {
        shot: "flick",
        explanation: "Perfect ball to flick through midwicket."
      };
  }

  if (length === "short ball") {

    if (line === "leg stump")
      return {
        shot: "pull shot",
        explanation: "Ideal pull shot."
      };

    return {
      shot: "cut shot",
      explanation: "Short ball outside off can be cut."
    };
  }

  return {
    shot: "defence",
    explanation: "Defensive shot is safest."
  };
}

app.get("/", (req, res) => {
  res.send("BatIQ Backend Running");
});

app.get("/scenario", (req, res) => {

  const line =
    lines[Math.floor(Math.random() * lines.length)];

  const length =
    lengths[Math.floor(Math.random() * lengths.length)];

  const pace =
    paces[Math.floor(Math.random() * paces.length)];

  const swing =
    movements[Math.floor(Math.random() * movements.length)];

  const decision = decideShot(line, length);

  res.json({
    line,
    length,
    pace,
    swing,
    correct_shot: decision.shot,
    explanation: decision.explanation
  });

});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});