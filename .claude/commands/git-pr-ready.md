# PR 제출 전 체크리스트

현재 브랜치와 베이스 브랜치를 비교하여 PR 제출 준비 상태를 점검하고 PR 본문 초안을 생성합니다.

## 입력

`$ARGUMENTS`에 베이스 브랜치가 있으면 사용, 없으면 `main` 또는 `master` 자동 탐지.

## 실행할 명령어

아래 명령어를 순서대로 실행하세요. BASE는 `$ARGUMENTS`가 있으면 그 값, 없으면 아래 탐지 명령으로 결정합니다.

```bash
# 현재 브랜치
git branch --show-current

# 베이스 브랜치 탐지 ($ARGUMENTS 없으면 자동)
git branch -a | grep -oE "(main|master)" | head -1

# 베이스 대비 커밋 목록
git log BASE..HEAD --oneline --no-merges

# 변경 파일 통계
git diff BASE...HEAD --stat

# TODO/FIXME/HACK 잔존 확인
git diff BASE...HEAD -U0 | grep "^\+" | grep -iE "TODO|FIXME|HACK|XXX"

# console.log 잔존 확인
git diff BASE...HEAD -U0 | grep "^\+" | grep -E "console\.(log|error|warn|debug)"

# TypeScript 타입 검사
npx tsc --noEmit 2>&1 | head -30

# ESLint 검사
npm run lint 2>&1 | tail -20

# 커밋 메시지 목록 (품질 확인용)
git log BASE..HEAD --format="%s" --no-merges
```

## 출력 형식

### PR 준비 상태 체크리스트

**현재 브랜치**: [브랜치명]
**베이스 브랜치**: [베이스 브랜치명]
**변경 커밋 수**: N개

| 항목 | 상태 | 비고 |
|------|------|------|
| 커밋 메시지 품질 | ✅ PASS / ❌ FAIL | 문제 커밋 명시 |
| TODO/FIXME 잔존 | ✅ PASS / ⚠️ WARNING | 파일명 및 라인 수 |
| console.log 잔존 | ✅ PASS / ⚠️ WARNING | 파일명 및 라인 수 |
| TypeScript 검사 | ✅ PASS / ❌ FAIL | 에러 수 및 첫 번째 에러 요약 |
| ESLint 검사 | ✅ PASS / ❌ FAIL / ⚠️ WARNING | 에러/경고 수 |

**전체 상태**: 🟢 PR 제출 가능 / 🟡 경고 확인 후 제출 / 🔴 수정 후 제출

#### 수정 필요 항목 (FAIL/WARNING만 해당)

- [각 FAIL 항목에 대해 구체적인 수정 방법을 한 줄씩 안내]
- [WARNING 항목은 "의도적이면 주석으로 명시 권장" 등으로 안내]

---

### PR 본문 초안

아래 내용을 GitHub PR Description에 붙여넣어 사용하세요:

**제목**: [브랜치명과 커밋 메시지를 종합한 PR 제목 제안 (50자 이내)]

---

## 개요

[변경 사항 2~3줄 요약. 왜 이 PR이 필요한지 맥락 포함]

## 주요 변경 사항

- [커밋 메시지와 변경 파일을 분석하여 핵심 변경 사항 bullet point 3~5개]

## 테스트 방법

- [ ] 로컬에서 `npm run dev` 실행 후 변경된 기능 동작 확인
- [ ] `npm run build` 빌드 성공 확인
- [ ] `npm run lint` 경고 없음 확인
- [변경 내용에 따라 추가 테스트 항목 자동 삽입]

## 체크리스트

- [ ] TypeScript 타입 오류 없음
- [ ] 불필요한 console.log 제거
- [ ] TODO 주석 정리 또는 이슈 등록
- [ ] 셀프 코드 리뷰 완료

---

**참고**: `npx tsc --noEmit` 실행에 수 초가 걸릴 수 있습니다. 명령어 실행 중 오류 발생 시 해당 항목은 "⚠️ 실행 오류 — 수동 확인 필요"로 표시합니다.
