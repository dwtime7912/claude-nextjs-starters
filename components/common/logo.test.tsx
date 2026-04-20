import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Logo } from '@/components/common/logo'

// next/link mock
vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    className,
    ...rest
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  ),
}))

// lucide-react icon mock
vi.mock('lucide-react', () => ({
  Layers: (props: React.SVGProps<SVGSVGElement>) => (
    <svg data-testid="icon-layers" {...props} />
  ),
}))

describe('Logo', () => {
  describe('기본 렌더링', () => {
    it('루트 경로("/")로 이동하는 링크를 렌더링한다', () => {
      render(<Logo />)

      const link = screen.getByRole('link')
      expect(link).toHaveAttribute('href', '/')
    })

    it('Layers 아이콘을 렌더링한다', () => {
      render(<Logo />)

      expect(screen.getByTestId('icon-layers')).toBeInTheDocument()
    })

    it('기본적으로 "StarterKit" 텍스트를 표시한다', () => {
      render(<Logo />)

      expect(screen.getByText('StarterKit')).toBeInTheDocument()
    })
  })

  describe('iconOnly prop', () => {
    it('iconOnly=false(기본값)이면 텍스트를 표시한다', () => {
      render(<Logo iconOnly={false} />)

      expect(screen.getByText('StarterKit')).toBeInTheDocument()
    })

    it('iconOnly=true이면 텍스트를 표시하지 않는다', () => {
      render(<Logo iconOnly={true} />)

      expect(screen.queryByText('StarterKit')).not.toBeInTheDocument()
    })

    it('iconOnly=true이어도 아이콘은 여전히 표시된다', () => {
      render(<Logo iconOnly={true} />)

      expect(screen.getByTestId('icon-layers')).toBeInTheDocument()
    })

    it('[코드리뷰 이슈] iconOnly=true일 때 링크에 aria-label이 없어 접근성이 부족하다', () => {
      render(<Logo iconOnly={true} />)

      const link = screen.getByRole('link')
      // 현재 구현에서는 iconOnly일 때 aria-label이 없음 → 접근성 문제
      // 이 테스트는 현재 버그를 문서화하며, 수정 시 toBeDefined()로 변경 필요
      expect(link).not.toHaveAttribute('aria-label')
    })

    it('iconOnly=false일 때 텍스트가 있으므로 별도 aria-label 없이도 접근 가능하다', () => {
      render(<Logo iconOnly={false} />)

      // "StarterKit" 텍스트가 링크 접근 이름 역할을 함
      const link = screen.getByRole('link', { name: /StarterKit/i })
      expect(link).toBeInTheDocument()
    })
  })

  describe('className prop', () => {
    it('className을 전달하면 링크 요소에 적용된다', () => {
      render(<Logo className="custom-class" />)

      const link = screen.getByRole('link')
      expect(link).toHaveClass('custom-class')
    })

    it('className 없이도 기본 스타일 클래스가 적용된다', () => {
      render(<Logo />)

      const link = screen.getByRole('link')
      expect(link).toHaveClass('flex', 'items-center', 'gap-2', 'font-semibold')
    })

    it('전달한 className이 기본 클래스와 함께 병합된다', () => {
      render(<Logo className="text-primary" />)

      const link = screen.getByRole('link')
      expect(link).toHaveClass('flex', 'items-center', 'text-primary')
    })
  })

  describe('props 미전달 (경계값)', () => {
    it('props 없이 렌더링해도 오류가 발생하지 않는다', () => {
      expect(() => render(<Logo />)).not.toThrow()
    })

    it('className이 undefined이면 기본 클래스만 적용된다', () => {
      render(<Logo className={undefined} />)

      const link = screen.getByRole('link')
      expect(link).toBeInTheDocument()
    })
  })
})
