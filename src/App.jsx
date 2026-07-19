import React, { useState } from 'react'
import './App.css'

const GenerateButton = React.memo(function GenerateButton({ onGenerate }) {
  return (
    <button 
      onClick={onGenerate}
      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-full transition-colors"
    >
      Generate
    </button>
  )
})
function PasswordGenerator() {
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(8)
  const [includeNumbers, setIncludeNumbers] = useState(false)
  const [includeSymbols, setIncludeSymbols] = useState(false)

  const generatePassword = () => {
    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (includeNumbers) characters += "0123456789"
    if (includeSymbols) characters += "!@#$%^&*()_+"

    let result = ""
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length))
    }
    setPassword(result)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg w-80 flex flex-col gap-5">
        <h1 className="text-white text-2xl font-bold text-center">
          Password Generator
        </h1>
        <p className="bg-gray-800 text-white text-center py-2 rounded-lg break-all">
          {password || "Your password will appear here"}
        </p>
        <div className="flex flex-col gap-1">
          <label className="text-gray-300 text-sm">
            Length: {length}
          </label>
          <input 
            type="range" 
            min="4" 
            max="20" 
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="accent-indigo-600"
          />
        </div>
        <label className="flex items-center gap-2 text-gray-300 text-sm">
          <input 
            type="checkbox" 
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
            className="accent-indigo-600"
          />
          Include Numbers
        </label>
        <label className="flex items-center gap-2 text-gray-300 text-sm">
          <input 
            type="checkbox" 
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
            className="accent-indigo-600"
          />
          Include Symbols
        </label>
        <GenerateButton onGenerate={generatePassword} />
      </div>
    </div>
  )
}
export default PasswordGenerator