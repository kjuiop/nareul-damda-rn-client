# 나를 담다 (nareul-damda) 📔

> AI와 함께 나를 기록하고, 성장하는 다이어리 앱

<br/>

## 📌 프로젝트 소개

**나를 담다**는 날마다의 감정·기억·생각을 자유롭게 기록하고,  
AI와의 대화를 통해 그 기록을 더 깊이 발전시킬 수 있는 **iOS 기반 AI 다이어리 앱**입니다.

단순한 일기 쓰기를 넘어, 사용자의 내면에서 발견된 단어·감정·관심사를 바탕으로  
도서·영상 등 콘텐츠를 추천하고, 나아가 일기를 하나의 **개인 콘텐츠**로 발전시킵니다.

```
기록 → AI 대화 → 성장 큐레이션 → 콘텐츠 발행
```

<br/>

## 🛠 기술 스택

### Frontend (App)
| 항목 | 기술 |
|------|------|
| Framework | React Native (Expo SDK) |
| Navigation | Expo Router |
| 상태 관리 | Zustand |
| 스타일링 | NativeWind (Tailwind CSS for RN) |
| 언어 | TypeScript |

### Backend (API Server)
| 항목 | 기술 |
|------|------|
| Language | Java |
| Framework | Spring Boot |
| Build Tool | Gradle |
| 보안 | Spring Security + JWT |
| 인증 | Apple Sign-In |

### Database
| 항목 | 기술 |
|------|------|
| Main DB | PostgreSQL |
| Cache | Redis |

### AI & 외부 API
| 항목 | 기술 |
|------|------|
| AI 대화 / 분석 | Claude API (Anthropic) |
| 도서 추천 | 카카오 책 API |
| 영상 추천 | YouTube Data API v3 |

### 배포
| 항목 | 기술 |
|------|------|
| 앱 빌드 | Expo EAS |
| 서버 | Railway 또는 AWS EC2 |

<br/>

## 📁 프로젝트 구조

```
nareul-damda/
├── app/                        # Expo Router 기반 화면 (파일 = 라우트)
│   ├── (auth)/
│   │   ├── login.tsx           # 로그인 화면
│   │   └── signup.tsx          # 회원가입 화면
│   ├── (tabs)/
│   │   ├── index.tsx           # 홈 (캘린더 / 타임라인)
│   │   ├── diary/
│   │   │   ├── index.tsx       # 일기 목록
│   │   │   ├── [date].tsx      # 날짜별 일기 상세
│   │   │   └── write.tsx       # 일기 작성 + AI 대화
│   │   ├── recommend.tsx       # 도서·영상 추천 화면
│   │   ├── schedule.tsx        # 일정 관리 화면
│   │   └── profile.tsx         # 프로필·설정
│   └── _layout.tsx
│
├── components/                 # 공통 UI 컴포넌트
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Card.tsx
│   ├── diary/
│   │   ├── ChatBubble.tsx      # AI 대화 버블
│   │   ├── DiaryCard.tsx       # 일기 목록 카드
│   │   └── KeywordTag.tsx      # 감정·키워드 태그
│   └── recommend/
│       ├── BookCard.tsx        # 도서 추천 카드
│       └── VideoCard.tsx       # 영상 추천 카드
│
├── store/                      # Zustand 상태 관리
│   ├── authStore.ts            # 인증 상태
│   ├── diaryStore.ts           # 일기 상태
│   └── recommendStore.ts       # 추천 콘텐츠 상태
│
├── hooks/                      # 커스텀 훅
│   ├── useAuth.ts
│   ├── useDiary.ts
│   └── useAIChat.ts            # Claude API 대화 훅
│
├── api/                        # API 호출 함수
│   ├── client.ts               # Axios 인스턴스
│   ├── auth.ts
│   ├── diary.ts
│   ├── ai.ts                   # Claude API 연동
│   └── recommend.ts
│
├── constants/                  # 상수 (색상, 폰트 등)
│   ├── colors.ts
│   └── typography.ts
│
├── types/                      # TypeScript 타입 정의
│   ├── diary.ts
│   ├── user.ts
│   └── recommend.ts
│
├── assets/                     # 이미지, 폰트 등 정적 파일
├── app.json                    # Expo 설정
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

<br/>

## ✨ 주요 기능 (MVP)

### 1. AI 대화형 다이어리
- 날짜별 브레인스토밍 방식의 자유로운 기록
- 입력 중 Claude AI가 자연스럽게 질문하며 기억을 확장
- 실시간 스트리밍 응답 (타이핑 효과)
- 대화 내용 저장 및 히스토리 조회

### 2. 감정·키워드 자동 분석
- 일기 저장 시 Claude API로 핵심 감정·키워드 자동 추출
- 추출된 태그 시각화
- 날짜별 감정 변화 타임라인

### 3. 콘텐츠 추천
- 키워드 기반 도서 추천 (카카오 책 API)
- 키워드 기반 유튜브 영상 추천 (YouTube Data API)
- 추천 이유 AI 코멘트 제공

### 4. 일정 & 알림 관리
- 일기 내 일정·약속 키워드 자동 감지
- 캘린더 뷰 연동
- 로컬 푸시 알림 (Expo Notifications)

### 5. 타임라인
- 날짜별 일기 + 감정 요약 카드
- 키워드 히스토리 시각화

<br/>

## 🚀 시작하기

### 사전 요구사항
- Node.js 18 이상
- npm 또는 yarn
- Expo CLI
- iOS 기기 또는 시뮬레이터 (iPhone)
- Expo Go 앱 (실기기 테스트 시)

### 설치

```bash
# 저장소 클론
git clone https://github.com/your-username/nareul-damda.git
cd nareul-damda

# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env
```

### 환경 변수 설정 (`.env`)

```env
# API 서버
API_BASE_URL=http://localhost:8080

# Anthropic Claude API
ANTHROPIC_API_KEY=your_anthropic_api_key

# 카카오 책 API
KAKAO_REST_API_KEY=your_kakao_api_key

# YouTube Data API
YOUTUBE_API_KEY=your_youtube_api_key
```

### 실행

```bash
# Expo 개발 서버 시작
npx expo start

# iOS 시뮬레이터 실행
npx expo start --ios

# Expo Go로 실기기 테스트
# 터미널에 뜨는 QR코드를 Expo Go 앱으로 스캔
```

<br/>

## 📅 개발 일정 (3개월 MVP)

| 기간 | 목표 |
|------|------|
| Month 1 · Week 1~2 | 환경 세팅, Expo 프로젝트 초기화, RN 기초 학습 |
| Month 1 · Week 3~4 | Apple 로그인, 인증 화면, DB 스키마 설계 |
| Month 2 · Week 5~6 | 일기 작성 화면, Claude API 대화 연동 |
| Month 2 · Week 7~8 | 감정·키워드 분석, 도서·영상 추천 기능 |
| Month 3 · Week 9~10 | 일정 자동 감지, 알림, 타임라인 완성 |
| Month 3 · Week 11~12 | QA, 온보딩, TestFlight 베타 배포 |

<br/>

## ✅ MVP 체크리스트

- [ ] 회원가입 / 로그인 (Apple Sign-In)
- [ ] 날짜별 일기 작성 및 저장
- [ ] AI와 대화하며 일기 확장 기능
- [ ] 감정·키워드 자동 추출 및 태그 표시
- [ ] 도서·영상 추천 화면
- [ ] 일정 등록 및 알림 기능
- [ ] 타임라인 화면
- [ ] TestFlight 베타 배포 완료

<br/>

## 🗺 로드맵

| 단계 | 내용 |
|------|------|
| 1단계 (MVP) | iOS 앱 출시 — AI 다이어리, 추천, 알림 기능 |
| 2단계 (콘텐츠화) | 일기 → 에세이·뉴스레터·SNS 포스트 변환 기능 |
| 3단계 (플랫폼) | 사용자 간 콘텐츠 공유 커뮤니티, 작가 후원 |

<br/>

## 🤝 기여

현재 1인 개발 중인 프로젝트입니다.  
피드백이나 제안은 Issue 또는 Pull Request로 남겨주세요.

<br/>

## 📄 라이선스

MIT License © 2026 nareul-damda