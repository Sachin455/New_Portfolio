import { HERO_CONTENT, RESUME_LINK } from "../../constants";
import { motion } from "framer-motion";
import { AnimatedCube } from "./AnimatedCube";
import { MiniCubes, HERO_CUBES } from "../MiniCubes";

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay },
  },
});

export const Home = ({ isLoaded }) => {
  return (
    <section id="home" className="relative overflow-hidden min-h-screen -mt-16 flex items-center justify-center pt-24 pb-20 px-4 lg:px-10">
      <div aria-hidden="true" className="aurora absolute inset-0" />
      <MiniCubes cubes={HERO_CUBES} />
      <div className="relative max-w-7xl w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
        {/* Left: Hero Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.h1
            variants={container(0)}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            className="font-inter text-4xl sm:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl whitespace-nowrap font-light tracking-tight text-gray-950 mb-6"
          >
            Hi, I'm Sachin Karki
          </motion.h1>
          <motion.span
            variants={container(0.3)}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            className="font-inter flow-text bg-clip-text text-2xl md:text-3xl tracking-tight text-transparent mb-4"
          >
            Backend & AI Developer
          </motion.span>
          <motion.p
            variants={container(0.6)}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            className="font-inter max-w-xl font-light tracking-tight text-base md:text-lg text-neutral-800 mb-8 lg:mb-0"
          >
            {HERO_CONTENT}
          </motion.p>
          <motion.div
            variants={container(0.9)}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            className="mt-2 lg:mt-8 flex flex-wrap justify-center gap-4 font-inter"
          >
            <a href="#projects" className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 px-8 rounded-lg font-medium transition-all hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5">
              See my projects
            </a>
            <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-600 py-3 px-10 rounded-lg font-medium transition-all hover:shadow-lg hover:-translate-y-0.5 border border-blue-100 hover:border-blue-200">
              Resume
            </a>
          </motion.div>
                </div>

        {/* Right: Animated Cube */}
        <div className="w-full lg:w-1/2 flex justify-center pt-20 pb-14 lg:py-0">
          <AnimatedCube />
        </div>
      </div>
    </section>
  );
};