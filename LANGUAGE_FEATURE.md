# 다국어 기능 추가 완료

유콘에너지 웹사이트에 한국어/영어 다국어 기능을 성공적으로 추가했습니다.

## 추가된 기능

### 1. 언어 변경 버튼
- 헤더 오른쪽에 "KO/EN" 언어 변경 버튼 추가
- 클릭 시 한국어와 영어 간 전환
- 선택된 언어는 localStorage에 저장되어 다음 방문 시에도 유지

### 2. 번역된 컴포넌트
- **Header**: 네비게이션 메뉴 번역
- **Hero**: 메인 배너 텍스트 번역
- **About**: 회사소개 섹션 번역
- **Services**: 사업분야 섹션 번역
- **Organization**: 조직도 섹션 번역
- **Contact**: 문의하기 섹션 번역
- **Footer**: 푸터 번역

### 3. 페이지별 번역
- 홈페이지
- 회사소개 페이지
- 사업분야 페이지
- 조직도 페이지
- 문의하기 페이지

### 4. SEO 최적화
- 각 언어별 메타 제목과 설명 번역
- 페이지별 다국어 SEO 지원

## 파일 구조

```
src/
├── context/
│   └── LanguageContext.js          # 언어 상태 관리 Context
├── translations/
│   └── index.js                    # 번역 데이터 및 t() 함수
├── components/
│   ├── LanguageToggle.js           # 언어 변경 버튼 컴포넌트
│   ├── Header.js                   # 업데이트된 헤더
│   ├── Hero.js                     # 업데이트된 히어로 섹션
│   ├── About.js                    # 업데이트된 어바웃 섹션
│   ├── Services.js                 # 업데이트된 서비스 섹션
│   ├── Organization.js             # 업데이트된 조직도 섹션
│   ├── Contact.js                  # 업데이트된 컨택트 섹션
│   └── common/
│       └── ServiceCard.js          # 업데이트된 서비스 카드
├── data/
│   ├── organization.js             # 다국어 조직도 데이터
│   └── services.js                 # 다국어 서비스 데이터
└── styles/
    └── components/
        └── languageToggle.css      # 언어 버튼 스타일
```

## 사용 방법

### 1. 개발 서버 시작
```bash
cd /Users/hajun/Projects/ucon-energy
npm start
```

### 2. 언어 변경
- 헤더 오른쪽의 "KO" 또는 "EN" 버튼을 클릭하여 언어 변경
- 변경된 언어는 자동으로 저장되어 다음 방문 시에도 유지됩니다

### 3. 번역 수정/추가
`src/translations/index.js` 파일에서 번역 텍스트를 수정하거나 추가할 수 있습니다.

```javascript
// 예시: 새로운 번역 추가
export const translations = {
  ko: {
    // 기존 번역...
    newSection: {
      title: '새로운 섹션',
      description: '새로운 설명'
    }
  },
  en: {
    // 기존 번역...
    newSection: {
      title: 'New Section',
      description: 'New Description'
    }
  }
};
```

### 4. 컴포넌트에서 번역 사용
```javascript
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';

const MyComponent = () => {
  const { language } = useLanguage();
  
  return (
    <div>
      <h1>{t('newSection.title', language)}</h1>
      <p>{t('newSection.description', language)}</p>
    </div>
  );
};
```

## 주요 특징

1. **Context API 사용**: React Context를 사용한 전역 언어 상태 관리
2. **LocalStorage 저장**: 사용자가 선택한 언어 설정 저장
3. **완전한 번역**: 모든 텍스트 콘텐츠가 번역됨
4. **반응형 디자인**: 언어 버튼이 모든 디바이스에서 적절히 표시됨
5. **SEO 친화적**: 각 언어별 메타데이터 지원

## 브라우저 지원

- Chrome (최신)
- Firefox (최신)
- Safari (최신)
- Edge (최신)

모든 기능이 정상적으로 작동하며, 사용자 경험을 해치지 않고 자연스럽게 언어를 전환할 수 있습니다.
