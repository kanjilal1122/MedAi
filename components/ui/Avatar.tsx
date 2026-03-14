
import { FaUser } from 'react-icons/fa'

interface AvatarProps {
  name?: string
  src?: string
  initials?: string
  gradient?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function Avatar({ 
  name, 
  src, 
  initials, 
  gradient = 'from-gray-600 to-gray-800',
  size = 'md',
  className = '' 
}: AvatarProps) {
  
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  }

  // If image source is provided
  if (src) {
    return (
      <img 
        src={src} 
        alt={name || 'Avatar'} 
        className={`rounded-full object-cover ${sizeClasses[size]} ${className}`}
      />
    )
  }

  // If initials are provided (e.g., "JD" for John Doe)
  if (initials) {
    return (
      <div className={`
        rounded-full bg-gradient-to-br ${gradient} 
        flex items-center justify-center text-white font-medium
        ${sizeClasses[size]} ${className}
      `}>
        {initials}
      </div>
    )
  }

  // Default fallback - user icon
  return (
    <div className={`
      rounded-full bg-gradient-to-br ${gradient} 
      flex items-center justify-center text-white
      ${sizeClasses[size]} ${className}
    `}>
      <FaUser className={size === 'sm' ? 'text-xs' : 'text-sm'} />
    </div>
  )
}