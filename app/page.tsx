'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'

const MatrixCanvas = dynamic(() => import('./components/MatrixCanvas'), {
  ssr: false,
})

export default function Home() {
  return (
    <main>
      <MatrixCanvas />
      <div className="content">
        <h1 className="title">ENTER THE MATRIX</h1>
        <p className="subtitle">Wake up, Neo...</p>
        <button className="cta-button" onClick={() => alert('The Matrix has you...')}>
          Take the Red Pill
        </button>
        <div className="features">
          <div className="feature">
            <h3>Immersive</h3>
            <p>Experience a fully immersive digital reality with stunning visuals</p>
          </div>
          <div className="feature">
            <h3>Interactive</h3>
            <p>Engage with dynamic elements that respond to your presence</p>
          </div>
          <div className="feature">
            <h3>Revolutionary</h3>
            <p>Step into the future of web experiences</p>
          </div>
        </div>
        <div className="scroll-indicator">↓</div>
      </div>
    </main>
  )
}
