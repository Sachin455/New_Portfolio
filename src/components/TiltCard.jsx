import { useRef } from "react";

// Leans toward the mouse, with a soft light that follows it
export const TiltCard = ({ children }) => {
  const ref = useRef(null);
  const reset = () => {
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const s = ref.current.style;
    s.setProperty("--rx", `${(0.5 - y) * 9}deg`);
    s.setProperty("--ry", `${(x - 0.5) * 11}deg`);
    s.setProperty("--gx", `${x * 100}%`);
    s.setProperty("--gy", `${y * 100}%`);
  };
  return (
    <div ref={ref} className="tilt h-full" onPointerMove={move} onPointerLeave={reset} onClickCapture={reset}>
      {children}
    </div>
  );
};
