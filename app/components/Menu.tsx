'use client'

import Link from "next/link"
import { usePathname } from "next/navigation";

interface MenuItem {
  key: string;
  label: string;
  path: string;
}
const menus = [
  {key: "home", label: "홈", path: "/"}, 
  {key: "profile", label: "프로필", path: "/profile"}, 
  {key: "projects", label: "프로젝트", path: "/projects"}, 
  {key: "guestbook", label: "방명록", path: "/guestbook"}
]
export default function Menu(){
  const pathname = usePathname();

  const isActive = (menuPath: string) => {
  if (menuPath === '/') {
    return pathname === '/'; // 홈은 정확히 일치할 때만
  }
  return pathname.startsWith(menuPath); // 나머지는 하위 경로까지 포함
};

  
  return(
    <nav className="flex flex-col text-[#333] font-gangwon min-w-[70px]">
      {menus.map((menu: MenuItem) => (
        <Link key={menu.key} href={menu.path} className={`${isActive(menu.path) ? 'bg-white text-black' : 'bg-[#f1f1f1]'} p-2 border border-1 border-[#dfdfdf] rounded-sm rounded-s-none`}>{menu.label}</Link>
      ))}
    </nav>
  )
}