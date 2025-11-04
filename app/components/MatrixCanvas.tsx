'use client'

import { useEffect, useRef } from 'react'
import p5 from 'p5'

export default function MatrixCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const sketch = (p: p5) => {
      class MatrixStream {
        x: number
        y: number
        speed: number
        chars: string[]
        length: number
        fontSize: number
        opacity: number

        constructor() {
          this.x = p.floor(p.random(0, p.width / 20)) * 20
          this.y = p.random(-500, -50)
          this.speed = p.random(2, 8)
          this.chars = []
          this.length = p.floor(p.random(10, 30))
          this.fontSize = 20
          this.opacity = p.random(150, 255)

          for (let i = 0; i < this.length; i++) {
            this.chars.push(this.randomChar())
          }
        }

        randomChar(): string {
          const chars = 'ｦｱｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
          return chars[p.floor(p.random(chars.length))]
        }

        update() {
          this.y += this.speed

          if (this.y - this.length * this.fontSize > p.height) {
            this.y = p.random(-500, -50)
            this.x = p.floor(p.random(0, p.width / 20)) * 20
            this.speed = p.random(2, 8)
          }

          if (p.random() > 0.95) {
            const index = p.floor(p.random(this.chars.length))
            this.chars[index] = this.randomChar()
          }
        }

        display() {
          p.textSize(this.fontSize)
          p.textFont('Courier New')

          for (let i = 0; i < this.chars.length; i++) {
            const yPos = this.y - i * this.fontSize

            if (yPos > 0 && yPos < p.height) {
              if (i === 0) {
                p.fill(220, 255, 220, this.opacity)
              } else {
                const fade = p.map(i, 0, this.chars.length, this.opacity, 0)
                p.fill(0, 255, 65, fade)
              }

              p.text(this.chars[i], this.x, yPos)
            }
          }
        }
      }

      let streams: MatrixStream[] = []
      let particles: Particle[] = []

      class Particle {
        x: number
        y: number
        vx: number
        vy: number
        alpha: number

        constructor(x: number, y: number) {
          this.x = x
          this.y = y
          this.vx = p.random(-2, 2)
          this.vy = p.random(-2, 2)
          this.alpha = 255
        }

        update() {
          this.x += this.vx
          this.y += this.vy
          this.alpha -= 5
        }

        display() {
          p.noStroke()
          p.fill(0, 255, 65, this.alpha)
          p.circle(this.x, this.y, 3)
        }

        isDead(): boolean {
          return this.alpha <= 0
        }
      }

      p.setup = () => {
        const canvas = p.createCanvas(p.windowWidth, p.windowHeight)
        canvas.parent(containerRef.current!)

        const streamCount = p.floor(p.width / 20)
        for (let i = 0; i < streamCount; i++) {
          streams.push(new MatrixStream())
        }
      }

      p.draw = () => {
        p.background(0, 30)

        for (let stream of streams) {
          stream.update()
          stream.display()
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          particles[i].update()
          particles[i].display()

          if (particles[i].isDead()) {
            particles.splice(i, 1)
          }
        }

        if (p.frameCount % 3 === 0 && particles.length < 50) {
          if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
            for (let i = 0; i < 3; i++) {
              particles.push(new Particle(p.mouseX, p.mouseY))
            }
          }
        }
      }

      p.windowResized = () => {
        p.resizeCanvas(p.windowWidth, p.windowHeight)
        streams = []
        const streamCount = p.floor(p.width / 20)
        for (let i = 0; i < streamCount; i++) {
          streams.push(new MatrixStream())
        }
      }

      p.mouseMoved = () => {
        for (let i = 0; i < 2; i++) {
          particles.push(new Particle(p.mouseX, p.mouseY))
        }
      }
    }

    const p5Instance = new p5(sketch)

    return () => {
      p5Instance.remove()
    }
  }, [])

  return <div id="canvas-container" ref={containerRef}></div>
}
