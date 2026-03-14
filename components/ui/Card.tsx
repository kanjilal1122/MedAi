'use client'

import { motion } from 'framer-motion'
import clsx from 'clsx'

export default function Card({ 
  children, 
  title,
  icon: Icon,
  action,
  className = '',
  variant = 'default' // 'default' or 'newspaper'
}:any) {
  const variants = {
    default: 'bg-white rounded-lg border border-gray-200 shadow-sm p-6',
    newspaper: 'border-b border-gray-200 pb-4'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={( className)}
      // clsx(variants[variant],
    >
      {(title || Icon) && (
        <div className="flex items-center justify-between mb-3"> 
          <h2 className="text-sm font-semibold uppercase tracking-wide text-black-500 mb-3 flex items-center gap-2">
            {Icon && <Icon className="text-gray-500" />}
            {title}
          </h2>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </motion.div>
  )
}


// import React from 'react'

// function Card({children title , icon , variant}) {
//   return (
//     <div className=''>{children}</div>
//   )
// }

// export default Card