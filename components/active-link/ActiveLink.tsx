'use client';
import Link from "next/link";
import style from './ActiveLink.module.css'
import { usePathname } from "next/navigation";

export const ActiveLink = ({ path, text }: { path: string; text: string }) => {
  const pathName = usePathname()
  
  return (
    <Link 
        className={` ${style.link} ${ (pathName == path) && style['active-link']} `} 
        href={path} 
        prefetch={true}
    >
        {text}
    </Link>
  )
}

export default ActiveLink
