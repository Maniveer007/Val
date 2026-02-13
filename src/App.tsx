import { useEffect, useState } from 'react'
import './App.css'

type Stage =
  | 'initial'
  | 'cat'
  | 'noOption'
  | 'success'
  | 'end'
  | 'crashing'

function App() {
  const [stage, setStage] = useState<Stage>('initial')
  const [noPos, setNoPos] = useState({ x: 0, y: 0 })
  const [noMoved, setNoMoved] = useState(false)
  const [message, setMessage] = useState('')
  const [countdown, setCountdown] = useState(3)

  useEffect(() => {
    document.title = "💖 Valentine Proposal 💖"
  }, [])

  // Reset No button when stage changes
  useEffect(() => {
    setNoPos({ x: 0, y: 0 })
    setNoMoved(false)
  }, [stage])

  const moveNoButtonOnce = () => {
    if (!noMoved) {
      const x = Math.random() * 200 - 100
      const y = Math.random() * 150 - 75
      setNoPos({ x, y })
      setNoMoved(true)
    }
  }
  const sendToSheet = async (message: string) => {
  const url = "https://script.google.com/macros/s/AKfycbwCfVpF_I2NkondIl9mM5zYSxycKX20WgRvyHZBYQHhBb3sX2qJmOIeJIxRsEC0gPrY/exec"
    
  const params = new URLSearchParams()
  params.append("message", message)

  await fetch(url, {
    method: "POST",
    body: params,
    mode: "no-cors" // prevents CORS errors
  })

  console.log("Message sent to Google Sheet!")
}


  // Handle final crash
  const handleCrash = async () => {
    await sendToSheet(message)
    setStage('crashing')

    for (let i = 3; i >= 0; i--) {
      setCountdown(i)
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }

    try {
      await fetch("/shutdown", {
        method: "POST"
      })
    } catch (err) {
      console.error("Shutdown failed:", err)
    }
  }

  return (
    <div className="valentine-container">

      {/* INITIAL SCREEN */}
      {stage === 'initial' && (
        <div className="center-card">
          <h1 className="title">Will you be my Valentine? 💖</h1>

          <button
            className="yes-button"
            onClick={() => setStage('success')}
          >
            Yes 💞
          </button>

          <button
            className="no-button"
            onMouseEnter={moveNoButtonOnce}
            onClick={() => setStage('cat')}
            style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
          >
            No 🙈
          </button>
        </div>
      )}

      {/* CAT SCREEN */}
      {stage === 'cat' && (
        <div className="center-card cat-card">
          <img
            src="https://media.tenor.com/DvWwqDSpr3MAAAAi/mochi-peach.gif"
            alt="Cute Cat"
            className="cat-gif"
          />

          <p className="cat-text">
            Pleaseeee 🥺 Will you Be my Valentine?
          </p>

          <div className="cat-buttons">
            <button
              className="yes-button"
              onClick={() => setStage('success')}
            >
              Yes 💗
            </button>

            <button
              className="no-button"
              onMouseEnter={moveNoButtonOnce}
              onClick={() => setStage('noOption')}
              style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
            >
              No 😭
            </button>
          </div>
        </div>
      )}

      {/* NO OPTION SCREEN */}
      {stage === 'noOption' && (
        <div className="center-card final-card">
          <h2 className="final-text">
            😢 You don’t have an option, My Love 💕
          </h2>

          <button
            className="yes-button"
            onClick={() => setStage('success')}
          >
            Yes 💖
          </button>
        </div>
      )}

      {/* SUCCESS SCREEN */}
      {stage === 'success' && (
        <div className="center-card final-card">
          <h1 className="happy-text">
            🎉 Happy Valentine’s Day! 💖
          </h1>

          <div className="roses-blast">
            🌹🌹🌹🌹🌹🌹🌹🌹🌹🌹
          </div>

          <textarea
            className="message-box"
            placeholder="Write your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            className="end-button"
            onClick={handleCrash}
          >
            Done 💝
          </button>
        </div>
      )}

      {/* CRASHING SCREEN */}
      {stage === 'crashing' && (
        <div className="center-card final-card">
          <h1 style={{ color: 'red' }}>{
            countdown?`⚠️ Server crashing in ${countdown}...`:"Please Refresh"
            }
          </h1>
        </div>
      )}

    </div>
  )
}

export default App
