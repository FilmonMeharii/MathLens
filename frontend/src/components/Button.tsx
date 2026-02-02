import React from 'react'

type Variant = 'primary' | 'ghost'
export default function Button({children, onClick, className='', variant='primary'}: {children: React.ReactNode, onClick?: () => void, className?: string, variant?: Variant}){
  const base = 'rounded px-4 py-2 font-medium transition transform focus:outline-none'
  const variantClasses = variant === 'primary' ? 'bg-sky-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5' : 'bg-white border text-slate-700 hover:shadow-sm'
  return (
    <button onClick={onClick} className={`${base} ${variantClasses} ${className}`}>{children}</button>
  )
}
