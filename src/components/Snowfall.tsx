import { SnowflakeIcon } from "@/components/Icons";

const SNOWFLAKES = [
  { left: "4%", size: "13px", duration: "13s", delay: "0s", opacity: 0.75 },
  { left: "10%", size: "17px", duration: "16s", delay: "-4s", opacity: 0.65 },
  { left: "16%", size: "12px", duration: "12s", delay: "-7s", opacity: 0.7 },
  { left: "23%", size: "16px", duration: "18s", delay: "-2s", opacity: 0.6 },
  { left: "29%", size: "14px", duration: "14s", delay: "-9s", opacity: 0.75 },
  { left: "36%", size: "18px", duration: "19s", delay: "-5s", opacity: 0.6 },
  { left: "43%", size: "13px", duration: "13s", delay: "-11s", opacity: 0.7 },
  { left: "50%", size: "15px", duration: "15s", delay: "-3s", opacity: 0.65 },
  { left: "57%", size: "12px", duration: "12s", delay: "-8s", opacity: 0.75 },
  { left: "64%", size: "17px", duration: "17s", delay: "-1s", opacity: 0.6 },
  { left: "71%", size: "14px", duration: "14s", delay: "-6s", opacity: 0.7 },
  { left: "78%", size: "16px", duration: "16s", delay: "-10s", opacity: 0.65 },
  { left: "85%", size: "13px", duration: "13s", delay: "-2s", opacity: 0.75 },
  { left: "92%", size: "18px", duration: "18s", delay: "-7s", opacity: 0.6 },
  { left: "96%", size: "14px", duration: "15s", delay: "-12s", opacity: 0.65 },
];

export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="snowflake inline-flex select-none text-white drop-shadow-[0_1px_2px_rgba(70,50,25,0.45)]"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          <SnowflakeIcon className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}
