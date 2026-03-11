import { useState, useRef, useEffect } from 'react'

export default function AudioToggle() {
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const ctxRef = useRef(null)
  const nodesRef = useRef([])

  useEffect(() => {
    // Show after opening animation settles
    const timer = setTimeout(() => setVisible(true), 5000)
    return () => clearTimeout(timer)
  }, [])

  const createAmbience = () => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    ctxRef.current = ctx
    const nodes = []

    // Deep drone - foundation
    const drone = ctx.createOscillator()
    const droneGain = ctx.createGain()
    drone.type = 'sine'
    drone.frequency.setValueAtTime(55, ctx.currentTime) // Low A
    droneGain.gain.setValueAtTime(0.03, ctx.currentTime)
    drone.connect(droneGain)
    droneGain.connect(ctx.destination)
    drone.start()
    nodes.push(drone)

    // Second harmonic - slight dissonance
    const drone2 = ctx.createOscillator()
    const drone2Gain = ctx.createGain()
    drone2.type = 'sine'
    drone2.frequency.setValueAtTime(82.5, ctx.currentTime) // Slightly off from E
    drone2Gain.gain.setValueAtTime(0.015, ctx.currentTime)
    drone2.connect(drone2Gain)
    drone2Gain.connect(ctx.destination)
    drone2.start()
    nodes.push(drone2)

    // Filtered noise - city hiss
    const noise = ctx.createBufferSource()
    const bufferSize = ctx.sampleRate * 4
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5
    }
    noise.buffer = buffer
    noise.loop = true

    const noiseFilter = ctx.createBiquadFilter()
    noiseFilter.type = 'lowpass'
    noiseFilter.frequency.setValueAtTime(200, ctx.currentTime)
    noiseFilter.Q.setValueAtTime(1, ctx.currentTime)

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.008, ctx.currentTime)

    noise.connect(noiseFilter)
    noiseFilter.connect(noiseGain)
    noiseGain.connect(ctx.destination)
    noise.start()
    nodes.push(noise)

    // Slow LFO on drone frequency for subtle movement
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.type = 'sine'
    lfo.frequency.setValueAtTime(0.05, ctx.currentTime)
    lfoGain.gain.setValueAtTime(2, ctx.currentTime)
    lfo.connect(lfoGain)
    lfoGain.connect(drone.frequency)
    lfo.start()
    nodes.push(lfo)

    nodesRef.current = nodes
  }

  const toggle = () => {
    if (playing) {
      nodesRef.current.forEach(n => {
        try { n.stop() } catch {}
      })
      if (ctxRef.current) {
        ctxRef.current.close()
        ctxRef.current = null
      }
      setPlaying(false)
    } else {
      createAmbience()
      setPlaying(true)
    }
  }

  return (
    <button
      className={`audio-toggle${visible ? ' visible' : ''}${playing ? ' playing' : ''}`}
      onClick={toggle}
      aria-label={playing ? 'Mute ambient audio' : 'Play ambient audio'}
    >
      <div className="audio-bars">
        <div className="audio-bar" />
        <div className="audio-bar" />
        <div className="audio-bar" />
        <div className="audio-bar" />
      </div>
      <span className="audio-label">{playing ? 'Sound on' : 'Sound'}</span>
    </button>
  )
}
