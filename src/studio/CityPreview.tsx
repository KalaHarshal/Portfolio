import { useState } from "react";
import {
  MapPin,
  Lightbulb,
  Construction,
  Trash2,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Loader,
} from "lucide-react";
const reports = [
  {
    name: "Road repair",
    place: "Market Road",
    status: "In progress",
    Icon: Construction,
    State: Loader,
    x: 49,
    y: 46,
    color: "#244bfa",
  },
  {
    name: "Streetlight",
    place: "Station Road",
    status: "Reported",
    Icon: Lightbulb,
    State: Clock3,
    x: 75,
    y: 30,
    color: "#a04c05",
  },
  {
    name: "Waste pickup",
    place: "City Park",
    status: "Resolved",
    Icon: Trash2,
    State: CheckCircle2,
    x: 24,
    y: 60,
    color: "#087859",
  },
];
export default function CityPreview({
  open,
}: {
  open: (issue: string) => void;
}) {
  const [index, select] = useState(0);
  const current = reports[index];
  return (
    <aside className="atlas" aria-label="Interactive CiTY sample map">
      <div className="mapArt">
        <svg
          viewBox="0 0 500 400"
          preserveAspectRatio="xMidYMid slice"
          width="100%"
          height="100%"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="blocks"
              width="100"
              height="76"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-27)"
            >
              <rect width="100" height="76" fill="#fbfcff" />
              <path
                d="M3 3h56v32H3zM63 3h34v32H63zM3 39h24v33H3zM31 39h66v33H31z"
                fill="#e2e8f6"
              />
              <path
                d="M12 10h34v18H12zM70 10h18v20H70zM38 46h49v18H38z"
                fill="#d9e1f2"
              />
            </pattern>
          </defs>
          <rect width="500" height="400" fill="url(#blocks)" />
          <path
            d="M-10 212L80 167 128 259 20 312Z M280 0L329 95 410 53 390 0Z"
            fill="#bae5cf"
            stroke="white"
            strokeWidth="5"
          />
          <path
            d="M-20 3C152 48 75 146 260 90S370 207 550 186"
            fill="none"
            stroke="#a5d7ff"
            strokeWidth="30"
          />
          <g stroke="white" strokeWidth="11" fill="none">
            <path d="M-10 321L508 57M110 -10L325 415M-10 195L365 4M293 410L510 299M255 0L460 410" />
            <path d="M-8 120Q170 317 515 215" />
          </g>
          <path
            d="M-10 321L215 206 171 120 336 36"
            stroke="#91adff"
            fill="none"
            strokeWidth="4"
            strokeDasharray="7 5"
          />
        </svg>
        <div className="mapTitle">
          <MapPin size={18} />
          CiTY
        </div>
        <div className="sampleLabel">Sample map</div>
        {reports.map(({ Icon, name, x, y, color }, i) => (
          <button
            key={name}
            style={{ left: x + "%", top: y + "%", background: color }}
            className="pin"
            aria-label={name}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <Icon size={19} />
          </button>
        ))}
        <div className="ticket" aria-live="polite" key={current.name}>
          <div>
            <strong>{current.name}</strong>
            <small>{current.place}</small>
          </div>
          <b style={{ color: current.color }}>
            <current.State size={15} />
            {current.status}
          </b>
        </div>
      </div>
      <div className="mapFooter">
        <span>Choose a pin to inspect a report</span>
        <button
          onClick={() => open(["Pothole", "Streetlight", "Garbage"][index])}
        >
          Try CiTY <ArrowUpRight size={17} />
        </button>
      </div>
    </aside>
  );
}
