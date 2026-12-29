# 📈 실시간 공시 모니터링 & AI 요약 알림 파이프라인

관심 종목의 전자공시(OpenDART)를 실시간으로 감시하고, **Gemini AI 요약**과 함께 **텔레그램(개인 봇 & 공개 채널)**으로 자동 발송하는 서버리스 모니터링 시스템

---

## 💡 프로젝트 기획 배경
투자 시 주가에 큰 영향을 미치는 전자공시를 매번 직접 찾아보는 번거로움을 줄이고, 공시가 발표되었을 때 **핵심 내용을 빠르게 파악**하기 위해 만들었습니다.  
별도의 서버 유지 비용 없이 24시간 안정적으로 운영하고, 스마트폰에서도 간편하게 종목을 관리할 수 있도록 **Google Sheets + Apps Script + GitHub Pages** 조합으로 구축했습니다.

---

## 🛠 기술 스택
- **Backend / Automation:** Google Apps Script (`code.gs`, 1분 주기 트리거 및 API 서버)
- **Database:** Google Sheets (`관심종목`, `공시내역`, `기업목록` 시트), Firebase Firestore
- **Frontend (Web App / PWA):** HTML / CSS / JavaScript, PWA (`manifest.json`, Service Worker, GitHub Pages 배포)
- **Push / Notification:** Firebase Cloud Messaging (FCM 웹 푸시), Telegram Bot API (개인 봇 & 공개 채널)
- **External APIs / Data:** OpenDART API (`list.json`, `document.xml`, `elestock.json`), Gemini API, Google News RSS, 네이버 금융 자동완성 API (`ac.stock.naver.com`)

---

## ✨ 주요 기능
1. **동적 관심종목 관리 (웹앱 ↔ 시트 연동)**
   * GitHub Pages 웹앱에서 기업명 자동완성 검색(`searchCorp`) 및 삭제(`deleteCorp`) 지원
   * 코드 수정 없이 Google Sheets의 `관심종목` 탭을 동적으로 읽어와 모니터링 대상 반영
2. **신규 공시 수집 및 중복 방지**
   * OpenDART API를 주기적으로 호출해 관심 종목의 공시 수집
   * `공시내역` 시트에 접수번호(`rcept_no`)를 기록하여 이미 처리한 공시의 중복 발송 원천 차단
3. **AI 핵심 요약**
   * Gemini API를 연동해 딱딱한 공시 원문 대신 핵심 내용을 요약 제공
4. **텔레그램 다중 채널 브로드캐스팅**
   * 개인 봇 대화방과 공개 채널(`@MyStockRadar`) 양쪽에 동시 발송 지원

## 수정사항 261228  
- **관련 뉴스 검색 정확도 고도화**
  - `analyzeWithGemini()`에서 공시 핵심 키워드(`newsKeywords`)를 함께 추출하도록 프롬프트 확장
  - Google News RSS에 `intitle:"기업명"` + 핵심 키워드 + `when:2d` 조건을 적용해 시황성 기사 혼입 차단
- **임원·주요주주 소유보고 상세 추출 보강 (`elestock.json`)**
  - `document.xml` ZIP 응답 지연/누락(`014` 등)으로 본문이 비어 있던 문제를 해결하기 위해 OpenDART 공식 `elestock.json` API 연동(`fetchElestockDetail()`) 추가 → 직위, 소유주식수, 증감 내역, 지분율을 정확하게 요약하도록 개선
- **원문 ZIP 파싱 및 디버깅 로그 강화**
  - ZIP 내 다중 파일 존재 시 용량이 가장 큰 본문 XML을 선택하도록 개선
 
## 수정사항 261229 
- **PWA 앱 출시 및 브랜딩 적용**
  - GitHub Pages(프론트엔드), Google Apps Script(백엔드 API·스케줄러), Firebase(FCM 웹 푸시)를 연동한 웹 앱을 PWA 형태로 배포 및 모바일·PC 홈 화면 설치 지원
  - 커스텀테마 아이콘 제작 및 `manifest.json`, `index.html`, `firebase-messaging-sw.js` 반영
- **공시시간(`HH:mm`, KST) 표시 추가**
  - 시트 기록, 텔레그램 알림, FCM 웹 푸시, 웹 피드 UI 전반에 공시 날짜와 함께 공시 시각(`HH:mm`, KST 기준)을 표시
- **모니터링 안정성 개선 (네트워크 예외 처리)**
  - OpenDART 일시적 접속 오류 발생 시 전체 루프가 중단되지 않고 다음 종목으로 넘어가도록 개선
- **기업 검색 정확도 고도화 (네이버 금융 자동완성 API 연동)**
  - 네이버 금융 자동완성 API 우선 호출 방식을 활용해 증권사/KRX 기준 상장 약칭(`현대차`, `LS ELECTRIC` 등)으로 검색되도록 개선
  - `기업목록` 시트의 종목코드 → DART 고유번호 매핑과 결합해 상장폐지 종목이 검색 결과에서 자동 제외되도록 처리
- **관심종목 UI 간소화**
  - 관심종목 목록에서 중복감을 주던 `ON/OFF` 토글 버튼을 제거
  
   
