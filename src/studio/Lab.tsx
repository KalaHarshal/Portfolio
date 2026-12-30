import { useState } from "react";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { samples, classify } from "./neighbors";
import { github } from "./projects";

const classifiers = ["Logistic regression", "Random forest", "XGBoost"];
// Fraud class precision, recall and F1, from notebook cells 23–25 and 30–32.
const results = [
  [
    [85, 63, 72],
    [95, 76, 85],
    [94, 80, 86],
  ],
  [
    [6, 89, 11],
    [88, 79, 83],
    [74, 85, 79],
  ],
];

function Scores({ labels, values }: { labels: string[]; values: number[] }) {
  return (
    <div className="scores">
      {labels.map((label, i) => (
        <div key={label}>
          <span>{label}</span>
          <div className="track">
            <div style={{ width: values[i] + "%" }} />
          </div>
          <strong>{values[i]}%</strong>
        </div>
      ))}
    </div>
  );
}
function Business() {
  const [x, setX] = useState(48);
  const [y, setY] = useState(56);
  const { nearest, winner } = classify(x, y);
  const labels = ["Low", "Medium", "High"];
  return (
    <>
      <div className="controls">
        <h3>Business health</h3>
        <p>
          Move the sliders to classify a fictional business. The three closest
          examples vote on its label. If all three disagree, the closest wins.
        </p>
        <label>
          Cash flow score <b>{x}</b>
          <input
            type="range"
            min="0"
            max="100"
            value={x}
            onChange={(e) => setX(+e.target.value)}
          />
        </label>
        <label>
          Reserves score <b>{y}</b>
          <input
            type="range"
            min="0"
            max="100"
            value={y}
            onChange={(e) => setY(+e.target.value)}
          />
        </label>
        <small>
          This browser demo uses 16 invented examples to illustrate
          classification. The original notebook uses LightGBM.
        </small>
      </div>
      <div className="readout" aria-live="polite">
        <small>3 nearest neighbors · Predicted class</small>
        <h3>{labels[winner]}</h3>
        <svg
          viewBox="-7 -7 114 114"
          style={{ height: 205, width: "100%" }}
          role="img"
          aria-label="Cash flow increases to the right and reserves increase upward. Lines connect the selected profile to its three neighbors."
        >
          {[0, 25, 50, 75, 100].map((n) => (
            <path
              key={n}
              d={`M0 ${n}h100 M${n} 0v100`}
              stroke="#ffffff33"
              strokeWidth=".5"
            />
          ))}
          {nearest.map(({ id }) => (
            <line
              key={id}
              x1={x}
              y1={100 - y}
              x2={samples[id][0]}
              y2={100 - samples[id][1]}
              stroke="white"
              strokeDasharray="2 1"
            />
          ))}
          {samples.map(([a, b, label], i) => (
            <circle
              key={i}
              cx={a}
              cy={100 - b}
              r={2.5}
              fill={["#ffba95", "#8abaff", "#72f6c6"][label]}
            />
          ))}
          <circle
            cx={x}
            cy={100 - y}
            r={4}
            fill="none"
            stroke="white"
            strokeWidth={1.5}
          />
        </svg>
        <small>Votes · {nearest.map((n) => labels[n.label]).join(" / ")}</small>
      </div>
    </>
  );
}
function Fraud() {
  const [index, choose] = useState(2);
  const [balanced, toggle] = useState(false);
  const values = results[Number(balanced)][index];
  return (
    <>
      <div className="controls">
        <h3>Card fraud detection</h3>
        <p>
          Compare six recorded experiments on the same 71,202 test transactions,
          including 123 fraud cases.
        </p>
        <label>
          Classifier
          <select value={index} onChange={(e) => choose(+e.target.value)}>
            {classifiers.map((name, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Balance training data with SMOTE
          <input
            type="checkbox"
            checked={balanced}
            onChange={() => toggle(!balanced)}
          />
        </label>
        <p>SMOTE adds synthetic examples of the rarer class during training.</p>
      </div>
      <div className="readout" aria-live="polite">
        <small>Notebook results · {balanced ? "SMOTE" : "Original data"}</small>
        <h3>{classifiers[index]}</h3>
        <Scores labels={["Precision", "Recall", "F1 score"]} values={values} />
        <p>
          The model caught {values[1]}% of fraud cases. Of the transactions it
          flagged, {values[0]}% were actually fraudulent.
        </p>
        <small>
          Rounded test metrics from the notebook. No new transactions are
          scored.
        </small>
      </div>
    </>
  );
}
export default function Lab() {
  const [fraud, set] = useState(false);
  return (
    <section id="lab">
      <div className="heading">
        <h2>
          ML lab<span>.</span>
        </h2>
        <small>
          <FlaskConical size={16} /> Interactive experiments
        </small>
      </div>
      <div
        className="filters"
        role="group"
        aria-label="Machine learning experiment"
      >
        {["Business health", "Card fraud"].map((label, i) => (
          <button
            key={label}
            aria-pressed={Boolean(i) === fraud}
            onClick={() => set(Boolean(i))}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="experiment">{fraud ? <Fraud /> : <Business />}</div>
      <a
        className="source"
        href={
          github +
          "/" +
          (fraud
            ? "Credit-Card-Fraud-Detection---Classification"
            : "MLCompetition1")
        }
        target="_blank"
        rel="noreferrer"
      >
        View original notebook on GitHub <ArrowUpRight />
      </a>
    </section>
  );
}
