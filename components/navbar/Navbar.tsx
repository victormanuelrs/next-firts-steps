import Link from 'next/link'
import { ActiveLink } from '../active-link/ActiveLink'

const navItems = [
  {path: '/about', text: 'About' },
  {path: '/pricing', text: 'Pricing' },
  {path: '/contact', text: 'Contact' },
]
export const Navbar = () => {
  console.log('Navbar creado')
  return (
    <nav className='flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded'>
        <Link href={'/'}>
          <span>Home</span>
        </Link>
        <div className='flex flex-1'></div>
        {navItems.map(navItem => (
          <ActiveLink key={navItem.path} path={navItem.path} text={navItem.text} />
        ))}
    </nav>
  )
}

export default Navbar
