import { site } from "@/data/site";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const highlights = [
  {
    label: "Own Farm Grown",
    icon: (
      <svg {...iconProps}>
        <path d="M12 20V10" />
        <path d="M12 14c-4.5 0-7-3-7-7 4 0 7 2.5 7 7Z" />
        <path d="M12 11c0-4 2.5-7 7-7 0 4-2.5 7-7 7Z" />
      </svg>
    ),
  },
  {
    label: "Solar-Dried",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M18.36 5.64l-1.41 1.41M7.05 16.95l-1.41 1.41" />
      </svg>
    ),
  },
  {
    label: "In-House Processing",
    icon: (
      <svg {...iconProps}>
        <path d="M3 10.5 12 4l9 6.5" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M9.5 20v-5.5h5V20" />
      </svg>
    ),
  },
  ...(site.fssai
    ? [
        {
          label: "FSSAI Licensed",
          icon: (
            <svg {...iconProps}>
              <path d="M12 3.5 5 6.5v5.5c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6.5l-7-3Z" />
              <path d="m9.2 12.2 1.9 1.9 3.7-3.8" />
            </svg>
          ),
        },
      ]
    : []),
];

function MarqueeGroup({ hidden = false }) {
  const passes = [0, 1];
  return (
    <ul className="facts-list" aria-hidden={hidden || undefined}>
      {passes.map((pass) =>
        highlights.map((item) => (
          <li
            key={`${pass}-${item.label}`}
            className="facts-item"
            data-repeat={pass > 0 ? "true" : undefined}
            aria-hidden={pass > 0 || undefined}
          >
            <span className="facts-icon">{item.icon}</span>
            <span className="facts-label">{item.label}</span>
          </li>
        ))
      )}
    </ul>
  );
}

export default function TrustStrip() {
  return (
    <section className="facts" aria-label="Brand trust highlights">
      <div className="facts-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  );
}
