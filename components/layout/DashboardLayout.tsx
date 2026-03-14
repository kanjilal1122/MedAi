'use client'

import { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import AIChatInput from '../dashboard/AIChatInput'

export default function DashboardLayout({ children }:any) {
  const [isListening, setIsListening] = useState(true)

  return (
    <div className=" bg-white h-screen flex overflow-hidden ">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header isListening={isListening} onListeningToggle={setIsListening} />
        <main className=" bg-white flex-1 overflow-y-auto bg-gray-50">
          {children}
        </main>
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
          <AIChatInput />
        </div>
      </div>
       
    </div>
  )
}