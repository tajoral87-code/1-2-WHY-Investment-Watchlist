
# WHY Investment Watchlist

## 프로젝트 소개

기업의 성장 가능성과 투자 근거, 위험 요인, 목표 매수가를 체계적으로 관리하는 투자 관심 종목 관리 서비스입니다.

코디세이 AI 올인원 과정 Mission 1-2 프로젝트입니다.

## 주요 기능

- 투자 대시보드 및 상태별 통계
- 관심 종목 등록, 조회, 수정, 삭제(CRUD)
- 기업명 및 종목 코드 검색
- 투자 상태별 필터링
- 필수 입력값 및 목표 매수가 검증
- 로딩, 오류, 빈 데이터 화면 처리
- 회원가입, 로그인, 로그아웃
- 로그인 사용자 전용 페이지
- 사용자별 데이터 접근 제한(RLS)
- 라이트 모드 및 다크 모드
- 모바일 반응형 디자인

## 기술 스택

- React 19
- Vite
- JavaScript
- React Router
- Supabase Database
- Supabase Authentication
- Context API
- CSS
- Git / GitHub
- Vercel

## 로컬 실행 방법

1. 저장소를 복제합니다.
2. npm install 명령어로 패키지를 설치합니다.
3. .env.example을 복사하여 .env.local 파일을 생성합니다.
4. Supabase 프로젝트 URL과 Publishable Key를 입력합니다.
5. npm run dev 명령어로 개발 서버를 실행합니다.
6. http://localhost:5173 에 접속합니다.

## 페이지 구성

| 경로 | 기능 |
| --- | --- |
| / | 대시보드 및 서비스 소개 |
| /stocks | 관심 종목 목록 |
| /stocks/new | 종목 등록 |
| /stocks/:id | 종목 상세 |
| /stocks/:id/edit | 종목 수정 |
| /login | 로그인 |
| /signup | 회원가입 |
| 기타 경로 | 404 Not Found |

## 프로젝트 구조

- src/components: 재사용 가능한 UI 컴포넌트
- src/pages: 페이지별 화면
- src/hooks: 커스텀 훅
- src/context: 인증 및 테마 전역 상태
- src/lib: Supabase 연결 및 데이터 처리

## 보너스 과제

### 1. 전역 상태 관리

Context API를 활용하여 사용자 인증과 테마 상태를 관리합니다.

### 2. 메모이제이션

useMemo, useCallback, React.memo를 활용하여 불필요한 계산과 렌더링을 줄입니다.

### 3. 회원 인증 및 접근 제한

Supabase Auth와 ProtectedRoute를 활용하여 로그인한 사용자만 관심 종목을 관리할 수 있도록 구현했습니다.

## 코드 검증

- npm run lint
- npm run build

## 배포

Vercel 배포 후 서비스 URL을 추가할 예정입니다.

## 개발 목적

React의 컴포넌트 구조, 상태 관리, 이벤트 처리, 라우팅, 비동기 데이터 처리 및 외부 데이터베이스 연동을 실습하는 프로젝트입니다.
