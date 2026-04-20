# Git Standup 요약

오늘 작업한 Git 커밋 내역을 분석하여 팀 데일리 스탠드업용 요약을 한국어로 작성합니다.

## 입력

`$ARGUMENTS`에 날짜(YYYY-MM-DD)가 있으면 해당 날짜 기준, 없으면 오늘 날짜 기준.

## 실행할 명령어

아래 명령어를 순서대로 실행하세요. TARGET_DATE는 `$ARGUMENTS`가 있으면 그 값, 없으면 오늘 날짜(date +%Y-%m-%d)로 치환합니다.

```bash
# 현재 git 사용자 이름
git config user.name

# 현재 브랜치
git branch --show-current

# 해당 날짜의 커밋 목록 (본인 작성, 머지 제외)
git log --author="$(git config user.name)" --since="TARGET_DATE 00:00" --until="TARGET_DATE 23:59" --format="%h|%s|%ad" --date=format:"%H:%M" --no-merges

# 변경 파일 통계
git log --author="$(git config user.name)" --since="TARGET_DATE 00:00" --until="TARGET_DATE 23:59" --no-merges --shortstat | grep "changed"

# 변경 파일 목록
git log --author="$(git config user.name)" --since="TARGET_DATE 00:00" --until="TARGET_DATE 23:59" --no-merges --name-only --format="" | sort -u | grep -v "^$"
```

## 출력 형식

---

### 데일리 스탠드업 요약

**날짜**: [조회 날짜]
**브랜치**: [현재 브랜치명]

#### 어제 한 일

- [커밋 메시지 기반으로 "무엇을 왜 했는지" 재서술 — 메시지 그대로 복사 금지]
- [변경 규모: 예) "총 N개 파일 수정"]

#### 오늘 할 일

- [커밋 흐름을 바탕으로 다음 작업 추론 1~2개 제안]
- (불확실하면 "미정 — 별도 논의 필요")

#### 블로커

- 없음 (WIP/TODO/fix 등 키워드가 없는 경우)
- [있으면 해당 커밋 메시지 기반으로 블로커 가능성 언급]

---

**커밋이 없는 경우**: "오늘 기록된 커밋이 없습니다. `/git-standup YYYY-MM-DD` 형식으로 날짜를 지정해보세요."
