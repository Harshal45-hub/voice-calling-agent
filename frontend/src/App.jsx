import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import CallControls from './components/CallControls'
import TranscriptViewer from './components/TranscriptViewer'
import Settings from './components/Settings'
import './index.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50">
        <nav className="bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-blue-600">AI Voice Agent</h1>
              </div>
              <div className="flex items-center space-x-4">
                <a href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Dashboard</a>
                <a href="/calls" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Calls</a>
                <a href="/transcripts" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Transcripts</a>
                <a href="/settings" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Settings</a>
              </div>
            </div>
          </div>
        </nav>
        
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/calls" element={<CallControls />} />
            <Route path="/transcripts" element={<TranscriptViewer />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App