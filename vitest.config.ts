import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom 환경으로 DOM API 사용 가능하게 설정
    environment: 'jsdom',
    // @testing-library/jest-dom 매처 전역 등록
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
  },
  resolve: {
    // @/* 경로 별칭 → 프로젝트 루트로 매핑
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
})
