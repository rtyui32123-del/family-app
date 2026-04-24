# 우리 가족 이야기 앱 — 배포 가이드

휴대폰 홈 화면에 앱처럼 설치해서 쓸 수 있도록 배포하는 방법입니다.
**개발 지식이 없어도 따라할 수 있도록** 작성했어요. 전체 소요 시간 약 15~20분.

---

## 📱 완성 후 모습

- 휴대폰 홈 화면에 아이콘이 생겨요
- 탭하면 일반 앱처럼 전체 화면으로 열림
- 인터넷 없어도 열림 (PWA 캐싱)
- 내 데이터는 **내 폰에만** 저장됨 (아무도 못 봄)

---

## 🚀 배포 방법 (Vercel 추천 — 무료)

### 1단계: 필요한 것 준비

준비물 2가지:
- **GitHub 계정** (없으면: https://github.com 가입)
- **Vercel 계정** (없으면: https://vercel.com — GitHub 계정으로 바로 가입 가능)

### 2단계: GitHub에 코드 올리기

1. https://github.com/new 접속
2. Repository name에 `family-app` 입력
3. **Private** 선택 (개인 정보니까 비공개 추천)
4. 초록색 **Create repository** 버튼 클릭

5. 다음 화면에서 **"uploading an existing file"** 링크 클릭
   (또는 https://github.com/본인아이디/family-app/upload/main 직접 접속)

6. `family-app` 폴더 안의 **모든 파일과 폴더를 드래그&드롭**
   (아래 파일들이 포함되어야 해요)
   ```
   family-app/
   ├── public/
   │   ├── favicon.svg
   │   ├── icon-192.png
   │   └── icon-512.png
   ├── src/
   │   ├── App.jsx
   │   ├── main.jsx
   │   └── index.css
   ├── index.html
   ├── package.json
   ├── vite.config.js
   ├── tailwind.config.js
   └── postcss.config.js
   ```

7. 맨 아래 **Commit changes** 버튼 클릭

### 3단계: Vercel로 배포

1. https://vercel.com/new 접속 (GitHub 계정으로 로그인)
2. **Import Git Repository** 목록에서 방금 만든 `family-app` 찾기
3. 오른쪽 **Import** 버튼 클릭
4. 설정은 건드리지 말고 바로 **Deploy** 클릭
5. 1~2분 기다리면 **🎉 Congratulations!** 화면
6. **Visit** 또는 주소(예: `family-app-xxx.vercel.app`) 클릭

### 4단계: 휴대폰에 설치

위에서 받은 주소를 휴대폰 브라우저로 여세요.

**아이폰 (Safari)**
1. 하단 **공유 버튼** (□↑) 탭
2. **홈 화면에 추가** 선택
3. **추가** 탭

**안드로이드 (Chrome)**
1. 우상단 **⋮** (점 3개) 탭
2. **홈 화면에 추가** 또는 **앱 설치**
3. **설치** 탭

끝! 홈 화면에 아이콘 생겼어요. 탭하면 앱처럼 열립니다.

---

## ⚠️ 꼭 알아두세요

### 데이터 저장 위치
- 입력한 모든 정보는 **휴대폰 브라우저 저장소**에 저장돼요
- 서버로 전송되지 않아요 → 완전 프라이빗 👍
- **단**, 브라우저 데이터 삭제하거나 앱 지우면 데이터도 사라짐

### 여러 기기에서 쓰려면?
지금 버전은 기기별로 데이터가 따로 있어요.
폰이랑 태블릿에서 같이 쓰려면 각각 입력해야 해요.
(동기화가 필요하면 알려주세요 — Firebase 같은 거 붙일 수 있어요)

### 백업하고 싶으면?
중요한 데이터니까 가끔 백업하세요.
브라우저 개발자 도구에서 `localStorage.getItem('family-app-data')` 쳐서 나오는 JSON을 어디다 복사해두면 돼요.
(백업 기능이 필요하면 알려주세요 — 추가해드릴게요)

---

## 🛠 로컬에서 먼저 테스트해보고 싶다면

Node.js 설치 필요: https://nodejs.org (LTS 버전 다운로드)

```bash
cd family-app
npm install
npm run dev
```

브라우저에서 http://localhost:5173 열면 바로 보여요.

---

## 💡 문제 생기면

- Vercel 배포 실패 → 보통 파일 누락. `package.json`이 루트에 있는지 확인
- 아이콘 안 보임 → `public/icon-192.png`, `icon-512.png` 있는지 확인
- 데이터 안 저장됨 → 시크릿 모드에서 열면 저장 안 돼요. 일반 모드로 열기
