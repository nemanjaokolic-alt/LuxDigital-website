'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'motion/react'

type Stat = {
  value: number
  suffix: string
  label: string
}

const stats: Stat[] = [
  { value: 100, suffix: '+', label: 'Projekata' },
  { value: 50, suffix: '+', label: 'Zadovoljnih klijenata' },
  { value: 6, suffix: '+', label: 'Godina iskustva' },
  { value: 98, suffix: '%', label: 'Zadovoljstvo klijenata' },
]

function Counter({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!active) return
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [active, value])

  return (
    <span className="font-serif text-5xl text-foreground lg:text-6xl">
      {display}
      <span className="text-gold">{suffix}</span>
    </span>
  )
}

export function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm"
        >
          <div className="grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center px-6 py-12 text-center lg:py-16"
              >
                <Counter value={stat.value} suffix={stat.suffix} active={inView} />
                <span className="mt-3 text-sm tracking-wide text-muted-foreground">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
