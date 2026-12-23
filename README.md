# 📈 실시간 공시 모니터링 & AI 요약 알림 파이프라인

관심 종목의 전자공시(OpenDART)를 실시간으로 감시하고, **Gemini AI 요약**과 함께 **텔레그램(개인 봇 & 공개 채널)**으로 자동 발송하는 서버리스 모니터링 시스템

---

## 💡 프로젝트 기획 배경
투자 시 주가에 큰 영향을 미치는 전자공시를 매번 직접 찾아보는 번거로움을 줄이고, 공시가 발표되었을 때 **핵심 내용을 빠르게 파악**하기 위해 만들었습니다.  
별도의 서버 유지 비용 없이 24시간 안정적으로 운영하고, 스마트폰에서도 간편하게 종목을 관리할 수 있도록 **Google Sheets + Apps Script + GitHub Pages** 조합으로 구축했습니다.

---

## 🛠 기술 스택
* **Backend / Automation:** Google Apps Script (`code.gs`)
* **Database:** Google Sheets (`관심종목`, `공시내역` 시트)
* **Frontend (Web App):** HTML / CSS / JavaScript (GitHub Pages 배포)
* **External APIs:** OpenDART API, Gemini API, Telegram Bot API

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
