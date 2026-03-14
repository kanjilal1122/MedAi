'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  FaStethoscope, 
  FaCompass, 
  FaFolder, 
  FaStickyNote,
  FaRegCompass 
} from 'react-icons/fa'

const navigation = [
  { name: 'Overview', href: '/overview', icon: FaCompass },
  { name: 'Cases', href: '/cases', icon: FaFolder },
  { name: 'Explore', href: '/explore', icon: FaRegCompass },
  { name: 'Records', href: '/records', icon: FaStickyNote },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className=" bg-[#f9f9f9] w-64 text-gray-700 border-r border-gray-200 flex flex-col p-4 shrink-0" >
      <div className="text-xl font-semibold tracking-tight mb-8 pl-2 text-white">
      <Link href="/overview">  
         <i className="fa-regular fa-stethoscope mr-2 text-gray-400"></i>
        AI OPD
        </Link>
      </div>

      <nav className="flex-1 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded text-base font-medium transition-colors
                ${isActive 
                  ? 'bg-[#eaeaea] text-black' 
                  : 'text-gray-700 hover:bg-[#eaeaea] hover:text-black'
                }
              `}
            >
              <Icon className="w-4 h-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="text-xs text-gray-500 border-t border-gray-700 pt-4 mt-4">
        <p className="px-2">OPD · realtime AI</p>
      </div>
    </aside>
  )
}