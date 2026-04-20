import { describe, it, expect } from 'vitest'
import { cn } from '@/lib/utils'

describe('cn()', () => {
  describe('기본 동작', () => {
    it('단일 클래스 문자열을 그대로 반환한다', () => {
      expect(cn('text-red-500')).toBe('text-red-500')
    })

    it('여러 클래스 문자열을 공백으로 합쳐 반환한다', () => {
      expect(cn('text-red-500', 'bg-white')).toBe('text-red-500 bg-white')
    })

    it('인수 없이 호출하면 빈 문자열을 반환한다', () => {
      expect(cn()).toBe('')
    })
  })

  describe('falsy 값 처리', () => {
    it('undefined를 전달하면 해당 항목을 무시한다', () => {
      expect(cn('text-red-500', undefined)).toBe('text-red-500')
    })

    it('null을 전달하면 해당 항목을 무시한다', () => {
      expect(cn('text-red-500', null)).toBe('text-red-500')
    })

    it('false를 전달하면 해당 항목을 무시한다', () => {
      expect(cn('text-red-500', false)).toBe('text-red-500')
    })

    it('빈 문자열을 전달하면 해당 항목을 무시한다', () => {
      expect(cn('text-red-500', '')).toBe('text-red-500')
    })

    it('모든 인수가 falsy이면 빈 문자열을 반환한다', () => {
      expect(cn(undefined, null, false, '')).toBe('')
    })
  })

  describe('조건부 클래스 (clsx 통합)', () => {
    it('true 조건의 클래스만 포함한다', () => {
      expect(cn('base', true && 'active', false && 'inactive')).toBe('base active')
    })

    it('객체 형태로 조건부 클래스를 적용한다', () => {
      expect(cn({ 'text-red-500': true, 'text-blue-500': false })).toBe('text-red-500')
    })

    it('배열 형태의 클래스를 병합한다', () => {
      expect(cn(['text-red-500', 'bg-white'])).toBe('text-red-500 bg-white')
    })

    it('중첩 배열을 평탄화하여 병합한다', () => {
      expect(cn(['text-red-500', ['bg-white', 'p-4']])).toBe('text-red-500 bg-white p-4')
    })
  })

  describe('Tailwind 충돌 해결 (tailwind-merge 통합)', () => {
    it('동일 속성의 뒤쪽 클래스가 앞쪽 클래스를 덮어쓴다', () => {
      // text-red-500과 text-blue-500은 같은 color 속성 → 뒤쪽 우선
      expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
    })

    it('padding 충돌 시 뒤쪽 클래스가 앞쪽을 덮어쓴다', () => {
      expect(cn('p-4', 'p-8')).toBe('p-8')
    })

    it('축약형과 개별 속성 충돌 시 뒤쪽 클래스가 우선된다', () => {
      // px-4는 padding-left/right, pl-2는 padding-left만 → pl-2가 px-4의 left를 덮어씀
      expect(cn('px-4', 'pl-2')).toBe('pr-4 pl-2')
    })

    it('서로 다른 Tailwind 속성은 모두 유지한다', () => {
      expect(cn('text-red-500', 'bg-blue-500')).toBe('text-red-500 bg-blue-500')
    })

    it('조건부 클래스에서도 Tailwind 충돌을 올바르게 해결한다', () => {
      const isActive = true
      expect(cn('text-gray-500', isActive && 'text-red-500')).toBe('text-red-500')
    })
  })

  describe('복합 시나리오', () => {
    it('문자열, 객체, 배열, 조건부를 혼합해서 올바르게 처리한다', () => {
      const result = cn(
        'base-class',
        { conditional: true, 'not-included': false },
        ['array-class'],
        undefined,
        'text-red-500',
        'text-blue-500', // 충돌 → text-blue-500만 남아야 함
      )
      expect(result).toBe('base-class conditional array-class text-blue-500')
    })

    it('className prop 병합 패턴(shadcn/ui 관용구)에서 올바르게 동작한다', () => {
      const defaultClass = 'px-4 py-2 bg-primary text-primary-foreground'
      const overrideClass = 'bg-secondary text-secondary-foreground'
      // bg와 text 모두 override 클래스로 덮어써야 함
      expect(cn(defaultClass, overrideClass)).toBe(
        'px-4 py-2 bg-secondary text-secondary-foreground',
      )
    })
  })
})
