
# WHY Investment Watchlist

코디세이 AI 올인원 과정 Mission 1-2
버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기

## 1. 프로젝트 소개

기업의 성장 가능성, 투자 근거, 위험 요인, 목표 매수가를 체계적으로 관리하는 투자 관심 종목 관리 서비스입니다.

React의 컴포넌트 구조, 상태 관리, 이벤트 처리, 선언적 렌더링, 라우팅, 비동기 데이터 처리 및 외부 데이터베이스 연동을 학습하기 위해 개발했습니다.

## 2. 서비스 및 저장소 주소

- 서비스: https://1-2-why-investment-watchlist.vercel.app/
- GitHub: https://github.com/tajoral87-code/1-2-WHY-Investment-Watchlist
- 배포 플랫폼: Vercel
- 브랜치: main

### 평가용 계정

- 이메일: why-demo@example.com
- 비밀번호: 평가자에게 별도 제공

## 3. 기술 스택

| 기술 | 사용 목적 |
| --- | --- |
| React 19 | 컴포넌트 기반 UI 및 상태 관리 |
| Vite | 개발 서버 및 배포용 빌드 |
| JavaScript | 애플리케이션 로직 |
| React Router | SPA 페이지 이동 |
| Supabase Database | 관심 종목 데이터 저장 및 CRUD |
| Supabase Auth | 회원가입 및 로그인 |
| Context API | 인증 및 테마 전역 상태 관리 |
| CSS | 반응형 디자인 및 다크 모드 |
| Git / GitHub | 버전 관리 및 소스 코드 저장 |
| Vercel | 웹서비스 배포 |

## 4. 주요 기능

- 투자 대시보드 및 상태별 통계
- 관심 종목 등록, 조회, 수정, 삭제
- 기업명 및 종목 코드 검색
- 투자 상태별 필터링
- 필수 입력값 및 목표 매수가 검증
- 로딩, 오류, 빈 데이터 화면 처리
- 회원가입, 로그인, 로그아웃
- 로그인 사용자 전용 페이지
- 사용자별 데이터 접근 제한
- 라이트 모드 및 다크 모드
- 모바일 반응형 디자인

## 5. 페이지 및 라우팅 구성

| 경로 | 컴포넌트 | 역할 |
| --- | --- | --- |
| / | HomePage | 서비스 소개 및 투자 대시보드 |
| /stocks | StockListPage | 종목 목록, 검색 및 필터 |
| /stocks/new | StockCreatePage | 신규 종목 등록 |
| /stocks/:id | StockDetailPage | 개별 종목 상세 조회 및 삭제 |
| /stocks/:id/edit | StockEditPage | 기존 종목 수정 |
| /login | LoginPage | 로그인 |
| /signup | SignupPage | 회원가입 |
| 기타 경로 | NotFoundPage | 잘못된 주소 안내 및 이동 링크 |

App.jsx에서 BrowserRouter, Routes, Route를 이용해 페이지를 구성했습니다.

Layout 컴포넌트를 통해 공통 헤더와 페이지 영역을 유지합니다.

관심 종목 관련 4개 경로는 ProtectedRoute로 보호합니다. 로그인하지 않은 사용자는 로그인 페이지로 이동합니다.

등록되지 않은 주소는 와일드카드 경로를 통해 NotFoundPage에서 처리합니다.

## 6. 프로젝트 폴더 구조와 분리 기준

- src/pages: URL 경로에 대응하는 화면 및 페이지별 이벤트 처리
- src/components: 여러 화면에서 사용할 수 있는 UI와 공통 기능
- src/hooks: 비동기 데이터 조회, 인증 및 테마 상태 접근 로직
- src/context: 여러 페이지에서 공유하는 전역 상태 관리
- src/lib: Supabase 연결 및 데이터베이스 접근 함수
- src/App.jsx: 라우팅 및 전역 Provider 구성
- src/App.css: 컴포넌트와 페이지 스타일
- src/index.css: 공통 스타일 및 테마 변수
- vercel.json: SPA 배포 환경의 경로 재작성 설정

화면 구성, 재사용 UI, 상태 관리, 외부 데이터 접근의 책임을 분리하여 유지보수성과 재사용성을 높였습니다.

## 7. 재사용 컴포넌트 설계

컴포넌트는 반복 사용 여부, 독립적인 역할, props를 통한 재사용 가능성을 기준으로 분리했습니다.

| 컴포넌트 | 역할 및 주요 props |
| --- | --- |
| Button | 버튼 공통 UI, onClick, disabled, variant |
| Input | 입력 필드, value, onChange, error |
| Select | 선택 입력, options, value, onChange |
| SearchBar | 검색 입력, value, onChange |
| StockCard | 종목 카드 표시, stock |
| StockList | 종목 카드 목록, stocks, onCreate |
| StockForm | 등록·수정 공통 폼, initialValues, onSubmit, onCancel, submitLabel |
| ErrorState | 오류 표시 및 재시도, message, onRetry |
| EmptyState | 빈 데이터 안내, message, actionLabel, onAction |
| ConfirmDialog | 삭제 확인, open, message, onConfirm, onCancel, busy |
| Header | 공통 메뉴, 인증 및 테마 관련 props |
| Loading | 공통 로딩 화면 |
| Layout | 공통 페이지 레이아웃 |
| ProtectedRoute | 인증 여부에 따른 접근 제한 |

특히 StockForm은 등록 화면과 수정 화면에서 동일한 컴포넌트를 재사용합니다.

등록 페이지에서는 기본 입력값을 사용하고, 수정 페이지에서는 initialValues로 기존 종목 데이터를 전달합니다.

이를 통해 중복 코드와 검증 로직의 불일치를 줄였습니다.

## 8. 커스텀 훅 분리 이유와 데이터 흐름

### 8-1. useStocks.js

관심 종목 목록을 조회하는 커스텀 훅입니다.

대시보드와 종목 목록에서 동일한 데이터 조회 및 상태 관리 로직을 재사용하기 위해 분리했습니다.

반환값:

- stocks: 조회된 종목 목록
- loading: 현재 요청의 로딩 여부
- error: 데이터 조회 실패 메시지
- refetch: 데이터 재조회 함수

데이터 흐름:

1. useAuth()에서 로그인 사용자 정보를 가져옵니다.
2. user.id를 userId로 관리합니다.
3. useEffect에서 getStocks()를 호출합니다.
4. stockService.js가 Supabase stocks 테이블을 조회합니다.
5. 성공하면 result에 종목 데이터를 저장합니다.
6. 실패하면 result에 오류 메시지를 저장합니다.
7. 현재 사용자와 요청에 해당하는 결과인지 확인합니다.
8. 페이지에 stocks, loading, error, refetch를 반환합니다.
9. 페이지는 반환된 상태에 따라 화면을 렌더링합니다.

### 8-2. useStockDetail.js

특정 종목의 상세 정보를 조회하는 커스텀 훅입니다.

상세 페이지와 수정 페이지에서 같은 종목 조회 로직을 재사용하기 위해 분리했습니다.

useParams()로 얻은 종목 id를 훅에 전달하고, getStock(id)를 호출하여 해당 종목을 조회합니다.

반환값은 stock, loading, error, refetch입니다.

### 8-3. useEffect 의존성 배열

useStocks의 의존성:

    [userId, requestId]

- userId: 로그인 사용자가 변경되면 새로운 사용자의 데이터를 조회합니다.
- requestId: 재시도 또는 재조회 요청이 발생하면 데이터를 다시 조회합니다.

useStockDetail의 의존성:

    [userId, id, requestId]

- userId: 로그인 사용자 변경에 대응합니다.
- id: 조회 대상 종목이 변경되면 새로운 상세 정보를 조회합니다.
- requestId: 재조회 요청에 대응합니다.

로그인 사용자가 없으면 데이터 요청을 실행하지 않습니다.

### 8-4. 비동기 요청의 안정성

각 훅은 active 변수를 사용하고 useEffect의 cleanup에서 active를 false로 변경합니다.

이를 통해 이전 요청이 늦게 완료되더라도 현재 화면의 상태에 잘못 반영되는 것을 방지합니다.

또한 result에 저장된 userId, requestId 및 종목 id를 현재 값과 비교하여 현재 요청에 해당하는 결과만 화면에 반환합니다.

refetch는 requestId를 증가시키고, 의존성 변경에 따라 useEffect가 다시 실행됩니다.

### 8-5. 데이터 접근 로직 분리

stockService.js에는 Supabase 데이터베이스 접근 함수가 있습니다.

- getStocks(): 전체 종목 목록 조회
- getStock(id): 특정 종목 조회
- createStock(stock): 신규 종목 등록
- updateStock(id, stock): 기존 종목 수정
- deleteStock(id): 종목 삭제

데이터베이스 요청이 실패하면 오류를 throw하여 호출한 훅이나 폼에서 처리하도록 구성했습니다.

UI 컴포넌트가 데이터베이스의 세부 구현에 직접 의존하지 않도록 책임을 분리했습니다.

## 9. Props와 State의 역할 및 데이터 전달

Props는 상위 컴포넌트에서 하위 컴포넌트로 전달하는 데이터와 함수입니다.

State는 사용자 입력이나 비동기 요청 등으로 변경되는 데이터를 관리합니다.

### 종목 목록의 데이터 전달

StockListPage
→ useStocks에서 데이터 조회
→ 검색 및 필터 조건 적용
→ StockList에 stocks 전달
→ StockCard에 개별 stock 전달
→ 종목 카드 렌더링

### 종목 등록 및 수정의 데이터 전달

StockCreatePage 또는 StockEditPage
→ StockForm에 onSubmit 전달
→ 수정 화면에서는 initialValues도 전달
→ StockForm이 form state 관리
→ Input과 Select에 value 및 onChange 전달
→ 사용자 입력으로 form state 변경
→ 저장 시 onSubmit(values) 호출
→ 상위 페이지에서 데이터베이스 저장 처리

데이터는 props를 통해 아래로 전달하고, 사용자 이벤트는 콜백 함수를 통해 상위 컴포넌트의 처리 로직과 연결합니다.

## 10. 이벤트 → 상태 변경 → 화면 렌더링

React의 선언적 렌더링을 다음 사례에서 구현했습니다.

### 사례 1. 종목 검색

파일: StockListPage.jsx

1. 사용자가 SearchBar에 기업명 또는 종목 코드를 입력합니다.
2. onChange를 통해 setSearch가 실행됩니다.
3. search state가 변경됩니다.
4. useMemo가 검색 조건에 맞는 filteredStocks를 계산합니다.
5. StockList에 새로운 목록이 전달됩니다.
6. 검색 결과와 종목 개수가 화면에 갱신됩니다.

### 사례 2. 투자 상태 필터

파일: StockListPage.jsx

1. 사용자가 투자 상태 Select에서 조건을 선택합니다.
2. onChange 이벤트가 발생합니다.
3. setStatus가 status state를 변경합니다.
4. filteredStocks가 다시 계산됩니다.
5. 선택한 투자 상태의 종목만 렌더링됩니다.

### 사례 3. 주식시장 및 통화 변경

파일: StockForm.jsx

1. 사용자가 주식시장을 선택합니다.
2. handleChange가 실행됩니다.
3. setForm으로 market과 currency가 변경됩니다.
4. 한국 시장이면 KRW, 미국 시장이면 USD가 설정됩니다.
5. 변경된 통화가 Select에 표시됩니다.

### 사례 4. 필수 입력값 검증

파일: StockForm.jsx

1. 사용자가 필수 항목을 입력하지 않고 저장을 요청합니다.
2. handleSubmit에서 validate()를 실행합니다.
3. setErrors로 오류 상태를 변경합니다.
4. 각 입력 필드에 오류 메시지가 표시됩니다.
5. 검증에 실패하면 데이터베이스 요청을 실행하지 않습니다.

### 사례 5. 저장 중 화면 변경

파일: StockForm.jsx

1. 유효성 검사를 통과한 사용자가 저장을 요청합니다.
2. setSubmitting(true)가 실행됩니다.
3. 입력 영역과 저장 버튼이 비활성화됩니다.
4. 버튼 문구가 저장 중...으로 변경됩니다.
5. 비동기 저장 요청이 실행됩니다.
6. 성공하면 상위 페이지에서 상세 화면으로 이동합니다.
7. 실패하면 submitError를 표시합니다.
8. finally에서 submitting 상태를 해제합니다.

### 사례 6. 삭제 확인창

파일: StockDetailPage.jsx

1. 삭제 버튼을 누릅니다.
2. setConfirmOpen(true)가 실행됩니다.
3. ConfirmDialog가 표시됩니다.
4. 취소하면 확인창이 닫힙니다.
5. 확인하면 삭제 요청을 실행합니다.
6. 성공하면 종목 목록으로 이동합니다.

## 11. 라우팅과 이벤트 및 렌더링 전체 흐름

종목 등록 기능을 대표 사례로 설명합니다.

    종목 등록 버튼 클릭
              ↓
    handleCreate 실행
              ↓
    navigate('/stocks/new')
              ↓
    React Router 경로 매칭
              ↓
    ProtectedRoute 인증 확인
              ↓
    StockCreatePage 렌더링
              ↓
    StockForm 렌더링
              ↓
    사용자 입력 이벤트
              ↓
    handleChange → setForm
              ↓
    입력 화면 재렌더링
              ↓
    저장 버튼 클릭
              ↓
    handleSubmit → validate
              ↓
    setSubmitting(true)
              ↓
    입력 비활성화 및 저장 중 표시
              ↓
    onSubmit(values)
              ↓
    StockCreatePage.handleSubmit
              ↓
    stockService.createStock
              ↓
    Supabase 데이터 저장
              ↓
    저장된 종목 id 반환
              ↓
    navigate('/stocks/:id')
              ↓
    StockDetailPage 렌더링
              ↓
    useParams로 id 확인
              ↓
    useStockDetail(id) 실행
              ↓
    로딩 화면 표시
              ↓
    데이터 조회 성공
              ↓
    신규 종목 상세 화면 표시

React Router를 통해 전체 HTML 페이지를 다시 불러오지 않고 필요한 화면 컴포넌트를 전환합니다.

## 12. CRUD 구현 방식

| 기능 | 페이지 | 데이터 처리 | 성공 후 결과 |
| --- | --- | --- | --- |
| Create | StockCreatePage | createStock(values) | 신규 종목 상세 화면 이동 |
| Read 목록 | StockListPage | useStocks → getStocks | 종목 카드 목록 표시 |
| Read 상세 | StockDetailPage | useStockDetail → getStock | 개별 종목 정보 표시 |
| Update | StockEditPage | updateStock(id, values) | 수정된 상세 화면 이동 |
| Delete | StockDetailPage | deleteStock(id) | 종목 목록 이동 |

삭제는 ConfirmDialog를 통해 사용자의 확인을 받은 후 실행합니다.

등록 및 수정은 StockForm을 공유하고, 성공 시 상세 페이지에서 저장된 데이터를 조회합니다.

## 13. 비동기 데이터 상태 처리

| 상태 | 화면 처리 |
| --- | --- |
| Loading | Loading 컴포넌트 표시 |
| Success | 조회된 목록 또는 상세 정보 표시 |
| Error | ErrorState와 다시 시도 버튼 표시 |
| Empty | EmptyState 또는 검색 결과 없음 안내 표시 |

StockListPage에서는 loading, error, 정상 조회 결과 순서로 조건부 렌더링을 수행합니다.

조회 결과가 없으면 StockList의 EmptyState가 표시됩니다.

등록된 종목은 있지만 검색 조건과 일치하는 종목이 없으면 별도의 검색 결과 없음 안내를 표시합니다.

ErrorState의 다시 시도 버튼은 refetch를 호출하여 데이터를 재조회합니다.

## 14. Controlled Form과 입력값 검증

StockForm의 입력값은 form state에서 관리합니다.

Input, Select, textarea의 value와 onChange를 연결하여 Controlled Form을 구현했습니다.

필수 입력 항목:

- 기업명
- 종목 코드
- 산업 분야
- 핵심 투자 근거

추가 검증 규칙:

- 공백만 입력한 필수값은 허용하지 않습니다.
- 목표 매수가는 선택 항목입니다.
- 목표 매수가를 입력했다면 유한한 숫자이며 0보다 커야 합니다.
- 종목 코드는 저장할 때 대문자로 변환합니다.
- 문자열 앞뒤 공백을 제거합니다.
- 미입력 목표 매수가는 null로 저장합니다.

제출 중에는 fieldset과 저장 버튼을 비활성화합니다.

submitting 상태와 검증 결과를 확인하여 불필요한 중복 제출을 방지합니다.

저장 요청 실패 시 submitError를 표시하고, finally에서 제출 중 상태를 해제합니다.

## 15. Supabase 선택 이유와 연동 과정

### 선택 이유

Supabase는 PostgreSQL 기반 데이터베이스와 사용자 인증 기능을 함께 제공합니다.

이번 미션은 React 프론트엔드 개발과 외부 데이터 연동을 학습하는 것이 목적이므로 별도의 백엔드 서버를 직접 구축하지 않고 Supabase를 사용했습니다.

선택 기준:

- JavaScript SDK를 이용한 CRUD 구현
- PostgreSQL 기반의 구조화된 데이터 관리
- 회원가입과 로그인 기능 제공
- RLS를 활용한 사용자별 데이터 접근 제한
- 무료 요금제를 활용한 학습 프로젝트 운영
- React 및 Vercel과 연동 가능한 구조

### 연동 과정에서 해결한 문제

1. 데이터베이스 테이블과 접근 정책 설정

stocks 테이블을 생성하고 사용자 식별을 위한 user_id를 설정했습니다.

로그인한 사용자가 자신의 데이터에 접근하도록 RLS 정책을 구성했습니다.

2. 환경변수 관리

Supabase URL과 Publishable Key를 .env.local에서 관리했습니다.

.gitignore를 이용해 실제 환경변수 파일이 GitHub에 올라가지 않도록 설정했습니다.

Vercel 배포 환경에는 동일한 환경변수를 별도로 등록했습니다.

3. 로컬과 배포 환경의 인증 주소 차이

Supabase Authentication의 Site URL을 실제 Vercel 배포 주소로 설정했습니다.

로컬 개발 주소와 배포 주소를 Redirect URLs에 등록하여 인증 링크의 이동 경로를 설정했습니다.

4. 비동기 데이터 요청 실패 처리

네트워크 연결 실패 시 오류를 화면에 표시하고 다시 시도할 수 있도록 구현했습니다.

5. SPA 배포 경로 처리

vercel.json의 rewrites 설정을 통해 상세 페이지에서 직접 접속하거나 새로고침할 때 React Router가 경로를 처리할 수 있도록 구성했습니다.

## 16. 보너스 과제 3개

### 보너스 1. Context API 전역 상태 관리

관련 파일:

- src/context/AuthContext.jsx
- src/context/ThemeContext.jsx
- src/hooks/useAuth.js
- src/hooks/useTheme.js

AuthContext는 로그인 사용자와 인증 상태를 공유합니다.

ThemeContext는 라이트 모드와 다크 모드 상태를 공유합니다.

App.jsx에서 AuthProvider와 ThemeProvider를 적용하여 여러 페이지에서 공통 상태를 사용할 수 있도록 구성했습니다.

테마 설정은 localStorage를 통해 새로고침 후에도 유지됩니다.

### 보너스 2. 메모이제이션 최적화

관련 파일:

- src/pages/StockListPage.jsx
- src/components/StockList.jsx
- src/hooks/useStocks.js
- src/hooks/useStockDetail.js

useMemo:

stocks, search, status가 변경될 때 검색 및 필터 결과를 다시 계산합니다.

useCallback:

handleCreate 및 refetch 함수의 참조를 안정적으로 유지합니다.

React.memo:

StockList를 memo로 감싸 전달받은 props가 변경되지 않은 경우 불필요한 렌더링을 줄일 수 있도록 구성했습니다.

useMemo와 useCallback을 함께 사용하여 StockList에 전달되는 배열과 함수 참조가 불필요하게 변경되는 것을 줄였습니다.

별도의 정량적 성능 측정은 수행하지 않았습니다.

### 보너스 3. 회원 인증 및 접근 제한

관련 파일:

- src/context/AuthContext.jsx
- src/components/ProtectedRoute.jsx
- src/pages/LoginPage.jsx
- src/pages/SignupPage.jsx
- src/App.jsx

Supabase Auth를 이용해 회원가입, 로그인, 로그아웃을 구현했습니다.

ProtectedRoute는 로그인하지 않은 사용자의 관심 종목 페이지 접근을 제한합니다.

Supabase RLS를 통해 사용자별 데이터 접근 정책을 구성했습니다.

별도 평가용 계정을 생성하여 기존 계정의 종목 목록이 노출되지 않는 것과 다른 계정의 상세 정보 조회가 차단되는 것을 확인했습니다.

## 17. 로컬 실행 방법

1. 저장소를 복제합니다.

    git clone https://github.com/tajoral87-code/1-2-WHY-Investment-Watchlist.git

2. 프로젝트 폴더로 이동합니다.

    cd 1-2-WHY-Investment-Watchlist

3. 패키지를 설치합니다.

    npm install

4. .env.example을 복사하여 .env.local을 생성합니다.

5. .env.local에 실제 Supabase 연결 정보를 입력합니다.

    VITE_SUPABASE_URL=your_supabase_project_url
    VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

별도 Supabase 프로젝트를 사용하는 경우 stocks 테이블과 인증 및 RLS 정책을 구성해야 합니다.

6. 개발 서버를 실행합니다.

    npm run dev

7. 브라우저에서 접속합니다.

    http://localhost:5173

Windows CMD에서는 npm.cmd 명령어를 사용할 수도 있습니다.

## 18. 코드 및 기능 검증

### 코드 검증 명령어

    npm run lint
    npm run build

기존 개발 및 배포 과정에서 ESLint 검사와 Production 빌드가 정상적으로 완료되었습니다.

### 실제 배포 환경 테스트 기록

테스트 일자: 2026-12-30

테스트 환경: Chrome / Vercel Production / Supabase

테스트 URL:
https://1-2-why-investment-watchlist.vercel.app/

| 테스트 항목 | 확인 결과 |
| --- | --- |
| 배포 사이트 접속 | 정상 |
| 기존 계정 데이터 조회 | 정상 |
| 신규 종목 등록 | 정상 |
| 종목 상세 조회 | 정상 |
| 상세 페이지 새로고침 | 정상 |
| 기존 종목 수정 | 정상 |
| 종목 삭제 | 정상 |
| 검색 및 상태 필터 | 정상 |
| 다크 모드 및 설정 유지 | 정상 |
| 평가용 계정 비밀번호 로그인 | 정상 |
| 계정별 종목 목록 분리 | 확인 |
| 다른 계정 상세 정보 조회 차단 | 확인 |
| 로그아웃 후 보호된 경로 접근 제한 | 정상 |

위 결과는 실제 배포된 웹사이트에서 개발자가 직접 수행한 수동 테스트 기록입니다.

로컬 환경에서도 필수 입력값 검증, 음수 목표 매수가 검증, 모바일 반응형 화면 및 네트워크 연결 실패 시 오류 표시를 확인했습니다.

계정 간 수정·삭제 권한의 직접 테스트와 메모이제이션의 정량적 성능 측정은 수행하지 않았습니다.

## 19. 프로젝트 학습 결과

이번 프로젝트를 통해 다음과 같은 React 개발 원리를 실습했습니다.

- 컴포넌트의 역할과 책임 분리
- Props와 State의 데이터 전달
- 사용자 이벤트와 선언적 렌더링
- useEffect와 비동기 데이터 처리
- 커스텀 훅을 통한 로직 재사용
- SPA 라우팅과 화면 전환
- Controlled Form 및 유효성 검사
- 외부 데이터베이스 CRUD
- 전역 상태 관리와 메모이제이션
- 사용자 인증과 데이터 접근 제한
- GitHub 버전 관리 및 Vercel 배포
