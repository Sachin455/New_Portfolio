import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

// Small glass cubes drifting behind a section. Nearer cubes react more to the mouse.
// Each cube: left %, top %, size px, depth 0-1, seconds per turn, show on phones
export const HERO_CUBES = [
  [4, 16, 34, 0.5, 26, false],
  [46, 11, 24, 0.3, 32, false],
  [52, 80, 46, 0.8, 24, false],
  [92, 14, 40, 0.7, 28, false],
  [95, 72, 58, 1, 22, false],
  [30, 88, 28, 0.4, 30, true],
  [86, 93, 30, 0.6, 25, true],
];
export const CONTACT_CUBES = [
  [8, 22, 60, 0.9, 24, false],
  [17, 70, 36, 0.5, 30, false],
  [88, 18, 38, 0.6, 27, false],
  [82, 68, 70, 1, 22, false],
  [6, 4, 28, 0.4, 28, true],
];

const MiniCube = ({ cube: [left, top, size, depth, seconds, phone], x, y }) => {
  const dx = useTransform(x, (v) => v * depth * -46);
  const dy = useTransform(y, (v) => v * depth * -46);
  return (
    <motion.div
      className={`absolute perspective-[600px] ${phone ? "" : "hidden md:block"}`}
      style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, x: dx, y: dy, opacity: 0.45 + depth * 0.5 }}
    >
      <div className="mini-cube" style={{ "--half": `${size / 2}px`, animationDuration: `${seconds}s` }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}
      </div>
    </motion.div>
  );
};

export const MiniCubes = ({ cubes }) => {
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (still) return;
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [still, x, y]);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {cubes.map((cube, i) => <MiniCube key={i} cube={cube} x={x} y={y} />)}
    </div>
  );
};
