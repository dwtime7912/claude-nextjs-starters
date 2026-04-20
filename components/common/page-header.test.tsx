import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PageHeader } from '@/components/common/page-header'

describe('PageHeader', () => {
  describe('기본 렌더링', () => {
    it('title을 h1 요소로 렌더링한다', () => {
      render(<PageHeader title="페이지 제목" />)

      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toBeInTheDocument()
      expect(heading).toHaveTextContent('페이지 제목')
    })

    it('description 없이도 오류 없이 렌더링한다', () => {
      expect(() => render(<PageHeader title="제목" />)).not.toThrow()
    })

    it('actions 없이도 오류 없이 렌더링한다', () => {
      expect(() => render(<PageHeader title="제목" />)).not.toThrow()
    })
  })

  describe('description prop', () => {
    it('description을 전달하면 단락 텍스트로 표시한다', () => {
      render(<PageHeader title="제목" description="페이지 설명입니다" />)

      expect(screen.getByText('페이지 설명입니다')).toBeInTheDocument()
    })

    it('description을 전달하면 p 요소로 렌더링한다', () => {
      const { container } = render(
        <PageHeader title="제목" description="설명" />,
      )

      const p = container.querySelector('p')
      expect(p).toBeInTheDocument()
      expect(p).toHaveTextContent('설명')
    })

    it('description을 전달하지 않으면 p 요소가 렌더링되지 않는다', () => {
      const { container } = render(<PageHeader title="제목" />)

      expect(container.querySelector('p')).not.toBeInTheDocument()
    })

    it('description이 undefined이면 표시되지 않는다', () => {
      render(<PageHeader title="제목" description={undefined} />)

      const { container } = render(<PageHeader title="제목" />)
      expect(container.querySelector('p')).not.toBeInTheDocument()
    })

    it('description이 빈 문자열이면 표시되지 않는다', () => {
      // 빈 문자열은 falsy이므로 조건부 렌더링에서 제외됨
      const { container } = render(<PageHeader title="제목" description="" />)

      expect(container.querySelector('p')).not.toBeInTheDocument()
    })
  })

  describe('actions prop', () => {
    it('actions를 전달하면 해당 콘텐츠를 렌더링한다', () => {
      render(
        <PageHeader
          title="제목"
          actions={<button type="button">새 항목</button>}
        />,
      )

      expect(screen.getByRole('button', { name: '새 항목' })).toBeInTheDocument()
    })

    it('actions를 전달하지 않으면 액션 컨테이너가 렌더링되지 않는다', () => {
      const { container } = render(<PageHeader title="제목" />)

      // actions wrapper div는 shrink-0 클래스를 가짐
      const actionWrapper = container.querySelector('.shrink-0')
      expect(actionWrapper).not.toBeInTheDocument()
    })

    it('여러 actions 요소를 전달하면 모두 렌더링한다', () => {
      render(
        <PageHeader
          title="제목"
          actions={
            <>
              <button type="button">취소</button>
              <button type="button">저장</button>
            </>
          }
        />,
      )

      expect(screen.getByRole('button', { name: '취소' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '저장' })).toBeInTheDocument()
    })

    it('actions로 텍스트 노드를 전달해도 렌더링된다', () => {
      render(<PageHeader title="제목" actions={<span>상태: 활성</span>} />)

      expect(screen.getByText('상태: 활성')).toBeInTheDocument()
    })
  })

  describe('className prop', () => {
    it('className을 전달하면 루트 요소에 적용된다', () => {
      const { container } = render(
        <PageHeader title="제목" className="custom-header" />,
      )

      expect(container.firstChild).toHaveClass('custom-header')
    })

    it('className 없이도 기본 스타일 클래스가 적용된다', () => {
      const { container } = render(<PageHeader title="제목" />)

      expect(container.firstChild).toHaveClass('flex', 'flex-col', 'gap-1')
    })

    it('전달한 className이 기본 클래스와 병합된다', () => {
      const { container } = render(
        <PageHeader title="제목" className="mt-4" />,
      )

      expect(container.firstChild).toHaveClass('flex', 'flex-col', 'mt-4')
    })
  })

  describe('title prop 경계값', () => {
    it('긴 제목 문자열도 h1에 올바르게 표시한다', () => {
      const longTitle = '매우 긴 페이지 제목입니다. '.repeat(5)
      render(<PageHeader title={longTitle} />)

      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(longTitle)
    })

    it('특수문자가 포함된 제목도 표시한다', () => {
      render(<PageHeader title="제목 <>&\"'" />)

      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("제목 <>&\"'")
    })
  })

  describe('복합 시나리오', () => {
    it('title, description, actions를 모두 전달하면 모두 렌더링한다', () => {
      render(
        <PageHeader
          title="사용자 관리"
          description="시스템 사용자 목록 및 권한을 관리합니다"
          actions={<button type="button">사용자 추가</button>}
        />,
      )

      expect(screen.getByRole('heading', { level: 1, name: '사용자 관리' })).toBeInTheDocument()
      expect(screen.getByText('시스템 사용자 목록 및 권한을 관리합니다')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '사용자 추가' })).toBeInTheDocument()
    })
  })
})
