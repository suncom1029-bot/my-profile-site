# 민성파파 - ERP Admin 포트폴리오 웹사이트

개인 프로필 및 포트폴리오를 소개하는 반응형 웹사이트입니다.

## 🌟 주요 기능

- **다크 모드 테마**: 현대적이고 세련된 다크 테마 디자인
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에서 완벽 동작
- **포트폴리오 필터링**: 기술 스택별로 프로젝트 필터링 가능
- **부드러운 스크롤**: 네비게이션 메뉴와의 매끄러운 페이지 이동
- **연락처 폼**: FormSubmit.co를 통한 이메일 제출 기능
- **모바일 메뉴**: 반응형 햄버거 메뉴
- **접근성**: WCAG 2.1 AA 표준 준수

## 📁 프로젝트 구조

```
my-profile-site/
├── index.html              # 메인 HTML 파일 (Tailwind CSS 클래스)
├── package.json            # npm 설정 및 빌드 스크립트
├── tailwind.config.js      # Tailwind CSS 설정 (커스텀 색상, 폰트)
├── src/
│   └── input.css          # Tailwind directives 및 커스텀 컴포넌트
├── dist/
│   └── output.css         # 빌드된 Tailwind CSS (자동 생성)
├── js/
│   ├── main.js            # 메인 초기화 및 유틸
│   ├── navigation.js      # 네비게이션 기능
│   ├── portfolio.js       # 포트폴리오 필터링
│   └── contact.js         # 연락처 폼 처리
├── assets/
│   └── images/           # 이미지 폴더
└── README.md             # 이 파일
```

## 🚀 시작하기

### 요구사항
- **Node.js** 18 이상 (https://nodejs.org/)
- **npm** 9 이상
- 최신 웹 브라우저 (Chrome, Firefox, Safari, Edge)

### 설치 및 실행

#### 1단계: 의존성 설치
```bash
npm install
```
Tailwind CSS와 필요한 의존성을 설치합니다.

#### 2단계: 개발 모드 실행 (선택사항)
```bash
npm run dev
```
`src/input.css`의 변경사항을 감지하여 자동으로 CSS를 재빌드합니다. 개발 중 사용하세요.

#### 3단계: 프로덕션 빌드
```bash
npm run build
```
최종 CSS를 최소화하여 `dist/output.css`에 생성합니다.

#### 4단계: 웹 브라우저에서 열기
`index.html` 파일을 웹 브라우저로 열어서 확인합니다.

## 🎨 커스터마이징 가이드

### 개인 정보 변경

**`index.html` 파일 편집:**

```html
<!-- Hero Section 수정 -->
<h1 class="hero-title">민성파파</h1>
<p class="hero-subtitle">ERP Admin</p>
<p class="hero-description">ERP 개발 및 Project PM을 전담하고 있습니다.</p>

<!-- Contact Section 수정 -->
<a href="mailto:uniadmin@nate.com">uniadmin@nate.com</a>
<a href="tel:010-1234-5678">010-1234-5678</a>
```

### 프로필 이미지 변경

1. 프로필 사진을 `assets/images/profile/` 폴더에 저장 (예: `profile.jpg`)
2. `index.html`의 이미지 경로 수정:
   ```html
   <img src="assets/images/profile/profile.jpg" alt="민성파파 프로필 사진" class="profile-image">
   ```

### 포트폴리오 프로젝트 추가/수정

**`js/portfolio.js` 파일의 `projects` 배열 수정:**

```javascript
const projects = [
    {
        id: 1,
        title: "프로젝트 제목",
        description: "프로젝트 설명",
        image: "https://via.placeholder.com/1200x675/...",
        categories: ["erp", "javascript"],  // 전체, html-css, javascript, erp
        technologies: ["HTML", "CSS", "JavaScript"],
        demoUrl: "#",
        codeUrl: "#"
    },
    // 더 많은 프로젝트...
];
```

### 색상 테마 변경

**`tailwind.config.js` 파일의 색상 설정 수정:**

```javascript
module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0a192f',  // 다크 네이비 (메인 배경)
          800: '#112240',  // 미드 네이비
          700: '#1a1a2e',  // 다크 블루그레이
        },
        'data-blue': '#64b5f6',   // 데이터 시각화 블루
        'data-cyan': '#00d4ff',   // 데이터 하이라이트
      },
      // ... 다른 설정들
    },
  },
}
```

수정 후 `npm run build`로 재빌드합니다.

### 소셜 링크 추가

`html` 파일의 적절한 위치에 링크 추가:

```html
<div class="social-links">
    <a href="https://github.com/username" target="_blank">GitHub</a>
    <a href="https://linkedin.com/in/username" target="_blank">LinkedIn</a>
    <a href="https://twitter.com/username" target="_blank">Twitter</a>
</div>
```

## 📧 연락처 폼 설정

이 사이트는 [FormSubmit.co](https://formsubmit.co)를 사용하여 이메일을 전송합니다.

### 첫 사용 시:
1. 사용자가 폼을 제출하면 `uniadmin@nate.com`으로 확인 이메일이 전송됩니다
2. 이메일의 링크를 클릭하여 확인합니다
3. 이후 모든 제출이 자동으로 이메일로 전달됩니다

### 이메일 주소 변경:
`index.html`의 폼 설정 수정:
```html
<form action="https://formsubmit.co/your-email@example.com" method="POST">
    <input type="hidden" name="_subject" value="포트폴리오 문의">
```

## 🌐 배포하기

### GitHub Pages (권장)

1. GitHub 계정 생성 (github.com)
2. 새 저장소 생성: `my-profile-site`
3. 로컬에서 git 초기화:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/my-profile-site.git
   git branch -M main
   git push -u origin main
   ```
4. GitHub에서 Settings → Pages → Main branch로 설정
5. 사이트가 `https://username.github.io/my-profile-site/`에 배포됨

### Netlify

1. [Netlify.com](https://www.netlify.com/)에 접속
2. "Drag and drop" 영역에 프로젝트 폴더 드래그
3. 자동으로 배포됨

### Vercel

1. [Vercel.com](https://vercel.com/)에 접속
2. "Import Git Repository" 선택
3. GitHub 저장소 연결
4. 자동으로 배포됨

## 🔧 기술 스택

- **HTML5**: 시맨틱 마크업 및 접근성 표준
- **Tailwind CSS**: 유틸리티 기반 CSS 프레임워크로 빠른 스타일링
  - CLI 기반 빌드 프로세스
  - 커스텀 ERP 테마 색상 (Navy Blue 팔레트)
  - 데이터 시각화 배경 패턴
  - 반응형 디자인 유틸리티
- **JavaScript (Vanilla)**: 프레임워크 없는 순수 자바스크립트
  - 부드러운 스크롤 네비게이션
  - 포트폴리오 동적 필터링
  - 폼 유효성 검증
  - 모바일 메뉴 토글
- **FormSubmit.co**: 백엔드 없는 이메일 솔루션
- **npm**: 의존성 관리 및 빌드 자동화

## ♿ 접근성 (Accessibility)

이 사이트는 다음 접근성 기준을 준수합니다:

- ✅ 키보드 네비게이션 완벽 지원
- ✅ WCAG 2.1 AA 표준 준수
- ✅ 시각 장애인을 위한 스크린 리더 지원
- ✅ 충분한 색상 대비 (4.5:1 이상)
- ✅ 이미지 alt 텍스트
- ✅ 감소된 동작 (prefers-reduced-motion) 지원

## 📱 반응형 디자인

- **Large Desktop** (1200px 이상): 최적화된 데스크톱 레이아웃
- **Tablet** (768px - 1024px): 2단 레이아웃, 모바일 메뉴
- **Mobile** (480px - 768px): 1단 레이아웃, 터치 최적화
- **Small Mobile** (480px 미만): 최소 레이아웃

## 🐛 문제 해결

### 폼이 작동하지 않음
- 첫 제출 후 이메일 확인 링크를 클릭했는지 확인
- FormSubmit.co 계정 상태 확인
- 브라우저 콘솔에서 오류 메시지 확인

### 이미지가 로드되지 않음
- 이미지 경로가 올바른지 확인
- 인터넷 연결 확인
- 이미지 파일이 실제로 존재하는지 확인

### 반응형이 작동하지 않음
- 브라우저의 개발자 도구에서 반응형 모드 활성화 (F12 → Ctrl+Shift+M)
- CSS 파일이 모두 로드되었는지 확인

## 📊 성능

- **Page Load**: < 3초
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **Mobile Friendly**: 100% 반응형
- **Browser Support**: 최신 브라우저 모두 지원

## 📝 라이센스

이 프로젝트는 개인 프로젝트입니다. 자유롭게 수정하여 사용할 수 있습니다.

## 📞 문의

웹사이트의 연락처 폼을 통해 연락주세요.

- 📧 이메일: uniadmin@nate.com
- 📱 전화: 010-1234-5678

---

**마지막 업데이트**: 2024년 12월 (Tailwind CSS 전환 완료)
**버전**: 1.1.0
**상태**: Tailwind CSS로 완전 전환, 프로덕션 준비 완료

Happy Coding! 🚀
