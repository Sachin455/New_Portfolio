"use client"

import { useAnimationFrame } from "motion/react"
import { useRef } from "react"
import { useReducedMotion } from "motion/react"
import { SiPython, SiFastapi, SiFlask, SiPostgresql, SiReact, SiFlutter } from "react-icons/si"

// One tool from my stack on each face
const FACES = { front: SiPython, left: SiFastapi, right: SiReact, top: SiFlask, bottom: SiPostgresql, back: SiFlutter }

const IDLE = { x: 7, y: 16 } // degrees per second when nobody is touching it

export const AnimatedCube = () => {
    const ref = useRef(null)
    const still = useReducedMotion()
    const cube = useRef({ m: null, vx: 0, vy: 0, drag: null, lift: 0 })

    // Turn around the screen's axes, so the cube always follows the pointer
    const turn = (x, y) => {
        const angle = Math.hypot(x, y)
        if (angle) cube.current.m = new DOMMatrix().rotateAxisAngle(x, y, 0, angle).multiply(cube.current.m)
    }

    useAnimationFrame((time, delta) => {
        const c = cube.current
        if (!ref.current) return
        if (!c.m) c.m = new DOMMatrix().rotateAxisAngle(1, 0, 0, -28).rotateAxisAngle(0, 1, 0, 38)
        const dt = Math.min(delta, 50) / 1000
        if (!c.drag) {
            // A flick keeps spinning, then eases back to the slow idle turn
            const ease = 1 - Math.exp(-dt * 1.3)
            c.vx += ((still ? 0 : IDLE.x) - c.vx) * ease
            c.vy += ((still ? 0 : IDLE.y) - c.vy) * ease
            turn(c.vx * dt, c.vy * dt)
            c.lift += ((still ? -30 : (1 + Math.sin(time / 1000)) * -30) - c.lift) * Math.min(1, dt * 4)
        }
        ref.current.style.transform = `translateY(${c.lift}px) ${c.m}`
    })

    const onPointerDown = (e) => {
        if (e.button) return
        e.currentTarget.setPointerCapture(e.pointerId)
        Object.assign(cube.current, { drag: { x: e.clientX, y: e.clientY, t: e.timeStamp }, vx: 0, vy: 0 })
    }
    const onPointerMove = (e) => {
        const c = cube.current
        if (!c.drag || !c.m) return
        const dx = e.clientX - c.drag.x
        const dy = e.clientY - c.drag.y
        const dt = Math.max(e.timeStamp - c.drag.t, 1) / 1000
        turn(-dy * 0.5, dx * 0.5)
        const cap = (v) => Math.max(-900, Math.min(900, v))
        c.vx = c.vx * 0.6 + cap((-dy * 0.5) / dt) * 0.4
        c.vy = c.vy * 0.6 + cap((dx * 0.5) / dt) * 0.4
        c.drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }
    }
    const onPointerUp = (e) => {
        const c = cube.current
        // Held still before letting go: stop there instead of flinging
        if (c.drag && (still || e.timeStamp - c.drag.t > 80)) c.vx = c.vy = 0
        c.drag = null
    }
    const onKeyDown = (e) => {
        const d = { ArrowLeft: [0, -160], ArrowRight: [0, 160], ArrowUp: [160, 0], ArrowDown: [-160, 0] }[e.key]
        if (!d || !cube.current.m) return
        e.preventDefault()
        if (still) return turn(d[0] / 8, d[1] / 8)
        cube.current.vx = d[0]
        cube.current.vy = d[1]
    }

    return (
        <div className="flex flex-col items-center">
        <div
            className="perspective-[800px] w-[200px] h-[200px] cursor-grab active:cursor-grabbing select-none touch-pan-y relative [transform-style:preserve-3d] rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-[60px] focus-visible:outline-blue-500"
            role="img"
            tabIndex={0}
            aria-label="Glass cube showing Python, FastAPI, Flask, PostgreSQL, React and Flutter. Drag it or use the arrow keys to spin it."
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onLostPointerCapture={onPointerUp}
            onKeyDown={onKeyDown}
        >
            <div aria-hidden="true" className="orbit-ring" style={{ "--in": "-62px", "--tilt": "translateY(-30px) rotateX(74deg) rotateY(-14deg)", "--t": "14s", "--dot": "#ec4899" }} />
            <div aria-hidden="true" className="orbit-ring" style={{ "--in": "-78px", "--tilt": "translateY(-30px) rotateX(70deg) rotateY(24deg)", "--t": "21s", "--dot": "#0ea5e9" }} />
            <div
                ref={ref}
                className="w-full h-full relative [transform-style:preserve-3d]"
            >
                {Object.entries(FACES).map(([side, Icon]) => (
                    <div
                        key={side}
                        className={`absolute w-full h-full rounded-xl opacity-70 ${side} glow-cube flex items-center justify-center`}
                    >
                        <Icon aria-hidden="true" className="text-7xl text-sky-600/80" />
                    </div>
                ))}
            </div>

            <style>{`
                .front { transform: rotateY(0deg) translateZ(100px); }
                .right { transform: rotateY(90deg) translateZ(100px); }
                .back { transform: rotateY(180deg) translateZ(100px); }
                .left { transform: rotateY(-90deg) translateZ(100px); }
                .top { transform: rotateX(90deg) translateZ(100px); }
                .bottom { transform: rotateX(-90deg) translateZ(100px); }

                .glow-cube {
                    background: linear-gradient(135deg, rgba(56,189,248,0.42), rgba(129,140,248,0.2) 50%, rgba(244,114,182,0.34));
                    box-shadow: 0 0 20px rgba(0, 163, 255, 0.25), 0 0 40px rgba(0, 163, 255, 0.15);
                    border: 1.5px solid rgba(255,255,255,0.95);
                }
            `}</style>
        </div>
        </div>
    )
}
