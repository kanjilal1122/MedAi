'use client'

import { useState } from 'react'
import { FaPaperclip, FaMicrochip, FaChevronDown, FaArrowUp } from 'react-icons/fa'

export default function AIChatInput() {
  const [message, setMessage] = useState('')

  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (!message.trim()) return
    console.log('Sending message:', message)
    setMessage('')
  }

  return (
    <div className=" bg-white border-t border-gray-200 px-6 py-4">
      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-sm pl-4 pr-2 py-2 shadow-sm">
            <button
              type="button"
              className="p-2 rounded-sm hover:bg-gray-200 text-gray-500 transition-colors"
              title="Attach file"
            >
             <FaPaperclip />
            </button>

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message AI OPD..."
              className="flex-1 bg-transparent border-0 focus:outline-none text-sm py-2 placeholder-gray-400"
            />

            <button
              type="button"
              className="flex items-center gap-1 bg-white border border-gray-300 rounded-sm px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <FaMicrochip />
              <span>GPT-4</span>
              {/* <select name="" id="" defaultValue="GPT-4">
                <option value="GPT-4" selected >GPT-4</option>
                <option value="Deepseek" selected >Deepseek</option>
                <option value="claude" selected >claude</option>
                <option value="Gemini" selected >Gemini</option>
              </select> */}
              {/* <FaChevronDown className="text-[10px] ml-1" /> */}
              {/* <FaArrowUp /> */}
            </button>

            <button
              type="submit"
              className="p-2 rounded-sm hover:bg-gray-200 text-gray-500 transition-colors cursor-pointer"
              title="Send"
            >
              <FaArrowUp />
            </button>
          </div>
        </form>
        <p className="text-xs text-gray-400 text-center mt-3">
          AI OPD may display inaccurate info. Double‑check responses.
        </p>
      </div>
    </div>
  )
}