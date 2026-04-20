import Link from 'next/link'
import { Layers } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  iconOnly?: boolean
}

/**
 * 앱 로고 컴포넌트
 * iconOnly 옵션으로 아이콘만 표시 가능 (사이드바 축소 시 활용)
 */
export function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2 font-semibold', className)}
      aria-label={iconOnly ? 'StarterKit 홈으로 이동' : undefined}
    >
      <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Layers className="size-4" />
      </div>
      {!iconOnly && (
        <span className="text-foreground">
          StarterKit
        </span>
      )}
    </Link>
  )
}
