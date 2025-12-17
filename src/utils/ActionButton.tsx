
import type { SectionId } from '@/types/type'
import React from 'react'
// import Link from '../components/nav/Link'
import {Link} from 'react-scroll'

type Props = {
    children: React.ReactNode,
    to?: SectionId,
    variant: 'link' | 'button',
    className?: string
}

const ActionButton = ({children, to, variant, className} : Props) => {
    const baseStyle = 'animate rounded-md px-10 py-2 cursor-pointer'
    const linkStyle = className || `${baseStyle} bg-yellow-500 hover:bg-red-500 hover:text-white`
    const buttonStyle = className || `${baseStyle} bg-red-500 hover:bg-yellow-500 hover:text-white`

  return variant === 'link' && to ? (
    <Link to={to} className={linkStyle} >
    {children}
    </Link>
  ) : (
    <button className={buttonStyle}>{children}</button>
  )
}

export default ActionButton