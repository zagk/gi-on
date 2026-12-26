# GI-ON 날씨

대한민국 전국 날씨를 한눈에 보여주는 날씨 대시보드입니다. GitHub Pages로 배포되며, 페이지를 열 때마다 브라우저가 날씨 API에서 최신 데이터를 직접 불러옵니다.

> 배포 주소: <https://zagk.github.io/gi-on/>

## 주요 기능

- **위치 자동 감지** — 브라우저 Geolocation으로 현재 위치를 찾고, BigDataCloud 역지오코딩으로 `부산광역시 연산5동` 같은 한국어 지명을 표시합니다.
  - 위치 권한이 없거나 감지에 실패하면 **서울**을 기본 위치로 표시합니다.
  - 헤더의 내 위치 버튼이나 위치 선택 시트에서 언제든 다시 감지할 수 있습니다.
- **전국 시·군 검색** — Open-Meteo 지오코딩이 한국 지명에 부정확한 경우가 있어, 전국 130여 개 시·군 데이터를 직접 내장했습니다. `수원`, `수원시`, `부산광역시`, `경기`, `seoul` 같은 검색을 지원합니다.
- **현재 날씨 (크게)** — 기온, 체감 온도, 날씨 상태, 최고/최저 기온, 일출/일몰, 습도, 바람, 강수확률, US AQI를 표시합니다.
- **시간별 예보** — 지금부터 24시간의 기온 곡선과 강수확률을 가로 스크롤로 보여줍니다.
- **주간 예보 (작게)** — 7일간의 날씨 아이콘, 강수확률, 최저/최고 기온과 기온 범위 바를 보여줍니다.
- **날씨 테마** — 날씨와 낮/밤에 따라 배경 그라데이션이 바뀌고, 별·비·눈·구름 효과가 나타납니다.
- **자동 업데이트** — 10분마다 자동 갱신하고, 탭으로 돌아오면 즉시 최신 데이터를 확인합니다. 헤더의 새로고침 버튼으로 수동 갱신도 가능합니다.
- **위치 저장** — 직접 고른 도시는 `localStorage`에 저장되어 다음 방문에도 유지됩니다.
- **반응형 & 접근성** — 모바일/데스크톱 레이아웃, 키보드(Esc로 시트 닫기), `prefers-reduced-motion` 존중.

## 실시간 업데이트 방식

GitHub Pages는 정적 파일만 호스팅하지만, 날씨 데이터는 페이지의 JavaScript가 **방문 시점과 10분마다 Open-Meteo API를 직접 호출**해 가져옵니다. 따라서 사이트를 다시 배포하지 않아도 항상 최신 날씨가 표시됩니다.

- API 키가 필요 없는 Open-Meteo를 사용하므로 클라이언트에 비밀 키를 노출하지 않습니다.
- Open-Meteo 모델은 약 15분마다 갱신되며, 페이지는 10분 주기 + 탭 복귀 시 갱신으로 이를 따라갑니다.

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| UI | React 19, TypeScript 7, Vite 8 |
| 스타일 | Tailwind CSS 4 (`@tailwindcss/vite`) |
| 데이터 | TanStack Query 5 (캐싱·자동 갱신·재시도) |
| 애니메이션 | Motion |
| 아이콘 | lucide-react |
| 날씨/대기질 | [Open-Meteo](https://open-meteo.com/) Forecast & Air Quality API |
| 역지오코딩 | [BigDataCloud](https://www.bigdatacloud.com/) Reverse Geocode API |
| 배포 | GitHub Actions + GitHub Pages |

## 로컬 실행

```bash
npm install
npm run dev        # http://localhost:5173/gi-on/
npm run build      # 타입 검사 + 프로덕션 빌드 (dist/)
npm run preview    # http://localhost:4173/gi-on/
```

`vite.config.ts`의 `base`가 `/gi-on/`으로 설정되어 있어 로컬에서도 `http://localhost:5173/gi-on/` 경로로 접속해야 합니다.

## 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 자동으로 빌드하고 GitHub Pages에 배포합니다.

1. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정합니다.
2. `main` 브랜치에 push합니다.
3. Actions 탭의 `Deploy to GitHub Pages` 워크플로가 완료되면 <https://zagk.github.io/gi-on/>에서 확인할 수 있습니다.

## 프로젝트 구조

```text
src/
  App.tsx                  # 화면 구성, 테마 상태
  components/
    Header.tsx             # 로고, 위치 선택, 내 위치, 새로고침
    Hero.tsx               # 현재 날씨 (큰 카드)
    Hourly.tsx             # 시간별 예보 + 기온 곡선
    Weekly.tsx             # 주간 예보
    LocationSheet.tsx      # 위치 검색/선택 시트
    WeatherEffects.tsx     # 별·비·눈·글로우 배경 효과
    ...
  hooks/
    useLocation.ts         # 위치 감지·저장
    useWeather.ts          # TanStack Query로 날씨 요청/자동 갱신
  lib/
    api.ts                 # Open-Meteo, BigDataCloud, Geolocation 래퍼
    cities.ts              # 전국 시·군 데이터와 검색
    weather.ts             # WMO 코드, 테마, AQI, 예보 가공
    format.ts              # 날짜·시간 포맷
```

## 참고

- 내장된 시·군 좌표는 각 지역 중심부의 근사값(시청·군청 기준)이라, 실제 위치와 수 km 차이가 날 수 있습니다.
- 대기질(US AQI)은 Open-Meteo Air Quality API가 제공하지 않으면 `--`로 표시됩니다.
- 날씨 데이터 출처: Open-Meteo (CC BY 4.0), 위치 데이터: BigDataCloud.
