import { cn } from '@/lib/utils'

interface PageContainerProps {
  children: React.ReactNode
  className?: string
}

/**
 * 페이지 콘텐츠 컨테이너
 * 일관된 좌우 패딩과 최대 너비를 제공
 */
export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <main className={cn('container mx-auto flex-1 px-4 py-8', className)}>
      {children}
    </main>
  )
}
