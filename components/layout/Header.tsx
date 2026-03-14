'use client'

import { usePathname } from 'next/navigation'
import { FaSearch, FaPlus, FaUser, FaMicrophone } from 'react-icons/fa'
import Toggle from '@/components/ui/Toggle'
import Avatar from '@/components/ui/Avatar'


export default function Header({ isListening, onListeningToggle }:any) {
  const param = usePathname();
  return (
    <header className="bg-white px-6 py-3 flex items-center justify-between shadow-[0_2px_6px_rgba(0,0,0,0.02)] border-b border-gray-100">
      <div className="text-sm font-medium text-gray-500">
        Dashboard {param}
      </div>
      
      <div className="flex items-center gap-4 text-gray-700">
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" title="Search">
           <i className="fas fa-search text-lg"></i>
        </button>
        
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" title="Add patient/appointment">
          <i className="fas fa-plus text-lg"></i>
        </button>

        <span className="w-px h-6 bg-gray-300"></span>

        <div className="flex items-center gap-3">
         {isListening? " Active listening" : "Off"}
          <Toggle 
            // label="Active listening"
            // checked={isListening}
            // onChange={onListeningToggle}
          />

          <div className="flex items-center gap-1.5 bg-gray-100 rounded-full py-1.5 pl-3 pr-4 text-sm max-w-[200px]">
            <FaMicrophone className="text-xs text-gray-600" />
            <span className="truncate text-gray-700">“I have fever and cough...”</span>
          </div>

          <Avatar 
            initials="JD"
            gradient="from-gray-600 to-gray-800"
          />
        </div>
      </div>
    </header>
  )
}