import React, { type ReactNode } from 'react'

interface TitleProps {
  children: string;
  className?: string;
}
const Title = ({children, className}:TitleProps) => {
  return (
   <h1 className={`page-title ${className}`}>{children}</h1>
  )
}

export default Title