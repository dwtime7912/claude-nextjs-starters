import { Footer } from '@/components/layout/footer'

/**
 * 공개 페이지 레이아웃 (랜딩, 소개 등)
 * Header는 루트 레이아웃에서 공통 적용, Footer는 공개 페이지에서만 표시
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <Footer />
    </>
  )
}
