"use client"

import Particles from "react-tsparticles"
import { useCallback } from "react"
import { loadSlim } from "tsparticles-slim"

export default function ParticlesBackground() {

  const particlesInit = useCallback(async (engine: any) => {
    await loadSlim(engine)
  }, [])

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1
        },
        particles: {
          number: {
            value: 50
          },
          color: {
            value: "#8b5cf6"
          },
          links: {
            enable: true,
            color: "#8b5cf6",
            distance: 150
          },
          move: {
            enable: true,
            speed: 1
          }
        }
      }}
    />
  )
}