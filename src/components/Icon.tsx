import React from 'react'

interface IconProps {
  name: string
  className?: string
  style?: React.CSSProperties
}

const Icon: React.FC<IconProps> = ({ name, className, style }) => {
  const iconStyle = { width: '16px', height: '16px', ...style }

  switch (name) {
    case 'hamburger':
      return (
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" strokeWidth="2"/>
          <line x1="0" y1="6" x2="18" y2="6" stroke="currentColor" strokeWidth="2"/>
          <line x1="0" y1="11" x2="18" y2="11" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    case 'back':
      return (
        <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M7 13L1 7L7 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'upload':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M10 10L8 8L6 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 8V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 10V11.2C14 12.8802 14 13.7202 13.673 14.362C13.3854 14.9265 12.9265 15.3854 12.362 15.673C11.7202 16 10.8802 16 9.2 16H6.8C5.11984 16 4.27976 16 3.63803 15.673C3.07354 15.3854 2.6146 14.9265 2.32698 14.362C2 13.7202 2 12.8802 2 11.2V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'chevron-right':
      return (
        <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M1 1L5 5L1 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'ocean':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M2 12L14 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M3 8L13 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M4 4L12 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M8 4V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M6 2L8 4L10 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'air':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M10.5 5.5L15 2L13.5 6.5L10.5 5.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M13.5 6.5L15 11L10.5 10.5L13.5 6.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M10.5 10.5L1 8L10.5 5.5V10.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'search':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M7.5 12.5C10.2614 12.5 12.5 10.2614 12.5 7.5C12.5 4.73858 10.2614 2.5 7.5 2.5C4.73858 2.5 2.5 4.73858 2.5 7.5C2.5 10.2614 4.73858 12.5 7.5 12.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'chevron-down':
      return (
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'sort':
      return (
        <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M3 4L5 2L7 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 8L5 10L7 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'check':
      return (
        <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M1 4L4 7L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'dots':
      return (
        <svg width="18" height="4" viewBox="0 0 18 4" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <circle cx="2" cy="2" r="2" fill="currentColor"/>
          <circle cx="9" cy="2" r="2" fill="currentColor"/>
          <circle cx="16" cy="2" r="2" fill="currentColor"/>
        </svg>
      )
    case 'chevron-left':
      return (
        <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={iconStyle}>
          <path d="M5 1L1 5L5 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    default:
      return null
  }
}

export default Icon