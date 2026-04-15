'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Settings,
  Users,
  FileText,
  BarChart3,
  Bell,
  type LucideIcon,
} from 'lucide-react'
import { Logo } from '@/components/common/logo'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: '대시보드', icon: LayoutDashboard },
  { href: '/dashboard/analytics', label: '애널리틱스', icon: BarChart3 },
  { href: '/dashboard/users', label: '사용자', icon: Users },
  { href: '/dashboard/posts', label: '게시글', icon: FileText },
  { href: '/dashboard/notifications', label: '알림', icon: Bell },
]

const bottomNavItems: NavItem[] = [
  { href: '/dashboard/settings', label: '설정', icon: Settings },
]

interface SidebarNavItemProps {
  item: NavItem
  pathname: string
}

function SidebarNavItem({ item, pathname }: SidebarNavItemProps) {
  const Icon = item.icon
  const isActive = pathname === item.href

  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
        isActive
          ? 'bg-primary text-primary-foreground'
          : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
      )}
    >
      <Icon className="size-4 shrink-0" />
      <span>{item.label}</span>
    </Link>
  )
}

/**
 * 대시보드 사이드바 컴포넌트
 * 상단 주요 메뉴 + 하단 설정 메뉴 구조
 */
export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r bg-background md:flex">
      {/* 로고 영역 */}
      <div className="flex h-14 items-center border-b px-4">
        <Logo />
      </div>

      {/* 네비게이션 */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {navItems.map((item) => (
          <SidebarNavItem key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>

      {/* 하단 메뉴 */}
      <div className="p-3">
        <Separator className="mb-3" />
        {bottomNavItems.map((item) => (
          <SidebarNavItem key={item.href} item={item} pathname={pathname} />
        ))}
      </div>
    </aside>
  )
}
