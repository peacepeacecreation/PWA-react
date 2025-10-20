'use client'

import { useState, useEffect, useRef } from 'react'

export default function Home() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Load saved time from localStorage
  useEffect(() => {
    const savedTime = localStorage.getItem('trackerTime')
    if (savedTime) {
      setTime(parseInt(savedTime))
    }
  }, [])

  // Save time to localStorage
  useEffect(() => {
    localStorage.setItem('trackerTime', time.toString())
  }, [time])

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1)
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning])

  // Online/Offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    setIsOnline(navigator.onLine)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    return {
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: secs.toString().padStart(2, '0'),
    }
  }

  const handleStartPause = () => {
    setIsRunning(!isRunning)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTime(0)
  }

  const formattedTime = formatTime(time)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
      {/* Online/Offline Indicator */}
      <div className="absolute top-4 right-4">
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 shadow-lg">
          <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
          <span className="text-white font-medium text-sm">
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>

      {/* Main Timer Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-2xl">
        <h1 className="text-white text-4xl md:text-5xl font-bold text-center mb-8">
          Time Tracker
        </h1>

        {/* Timer Display */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 md:p-12 mb-8">
          <div className="flex items-center justify-center gap-2 md:gap-4">
            <div className="text-center">
              <div className="text-6xl md:text-8xl font-bold text-white tabular-nums">
                {formattedTime.hours}
              </div>
              <div className="text-white/70 text-sm md:text-base mt-2">Hours</div>
            </div>
            <div className="text-6xl md:text-8xl font-bold text-white/50">:</div>
            <div className="text-center">
              <div className="text-6xl md:text-8xl font-bold text-white tabular-nums">
                {formattedTime.minutes}
              </div>
              <div className="text-white/70 text-sm md:text-base mt-2">Minutes</div>
            </div>
            <div className="text-6xl md:text-8xl font-bold text-white/50">:</div>
            <div className="text-center">
              <div className="text-6xl md:text-8xl font-bold text-white tabular-nums">
                {formattedTime.seconds}
              </div>
              <div className="text-white/70 text-sm md:text-base mt-2">Seconds</div>
            </div>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleStartPause}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg ${
              isRunning
                ? 'bg-yellow-400 hover:bg-yellow-500 text-yellow-900'
                : 'bg-green-400 hover:bg-green-500 text-green-900'
            }`}
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={handleReset}
            className="px-8 py-4 rounded-xl font-bold text-lg bg-red-400 hover:bg-red-500 text-red-900 transition-all transform hover:scale-105 active:scale-95 shadow-lg"
          >
            Reset
          </button>
        </div>

        {/* PWA Info */}
        <div className="mt-8 text-center">
          <p className="text-white/70 text-sm">
            {isOnline
              ? '✨ Online mode - All features available'
              : '📱 Offline mode - Timer works without internet!'}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-white/80 text-sm">
          PWA Time Tracker • Works Offline
        </p>
      </div>
    </div>
  )
}
