import { EXPERIENCES } from "../../constants"
import { motion, useScroll } from "framer-motion"
import { useRef } from "react"

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { 
      duration: 0.5, 
      delay: delay,
      ease: "easeOut"
    },
  },
});


export const Experience = () => {
  const list = useRef(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] })
  return (
    <section id="experience" className="py-20  border-neutral-800 bg-white/70 backdrop-blur">
      <motion.h2
            variants={container(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        className="font-inter text-4xl md:text-5xl font-light tracking-tight text-center mb-16 text-gray-900"
      >
        Experience
      </motion.h2>

      <motion.div
            variants={container(0.5)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        ref={list}
        className="relative space-y-12 max-w-5xl mx-auto pl-14 pr-4 sm:pl-20 sm:pr-6"
      >
        {/* Line that fills as you scroll */}
        <div aria-hidden="true" className="absolute left-[26px] sm:left-[38px] top-4 bottom-4 w-1 rounded-full bg-sky-100">
          <motion.div style={{ scaleY: scrollYProgress }} className="h-full w-full origin-top rounded-full bg-gradient-to-b from-sky-400 via-violet-500 to-pink-500" />
        </div>
        {EXPERIENCES.map((exp, index) => (
          <motion.div
            key={index}
            variants={container(0.5)}
            whileInView="visible"
            viewport={{ once: true }}
            className="relative flex flex-col lg:flex-row gap-6 p-6 rounded-2xl bg-white shadow-md border border-gray-100 transition hover:shadow-lg"
          >
            <div aria-hidden="true" className="absolute top-7 -left-[40px] sm:-left-[53px] w-[26px] h-[26px] perspective-[400px]">
              <div className="mini-cube" style={{ "--half": "13px", animationDuration: "16s" }}>
                {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}
              </div>
            </div>

            {/* Left Side - Year */}
            <div className="lg:w-1/4 text-sm text-sky-600 font-medium">{exp.year}</div>

            {/* Right Side - Content */}
            <div className="lg:w-3/4">
              <h3 className="text-xl font-semibold text-gray-900">
                {exp.role}
                <span className="text-sky-500 font-normal"> @ {exp.company}</span>
              </h3>
              <p className="text-base text-gray-600 mt-1 mb-3">{exp.description}</p>

              <div className="flex flex-wrap gap-2 mt-2">
                {exp.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-sky-100 text-sky-800 text-sm rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
