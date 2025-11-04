# Pretendard 폰트 적용 가이드

## 파일 위치
- CSS: `/assets/fonts/pretendard/pretendard-global.css`
- 폰트 파일: `/assets/fonts/pretendard/woff2/PretendardVariable.woff2`

## 적용 방법

### 방법 1: Admin Panel Custom CSS (가장 간단)

1. NodeBB Admin Panel 접속 (`https://forum.hanchaeum.kr/admin`)
2. **Appearance** > **Custom CSS** 메뉴로 이동
3. 다음 코드를 추가하고 **Enable Custom CSS** 체크:

```css
@import url('/assets/fonts/pretendard/pretendard-global.css');
```

또는 직접 추가:

```css
@font-face {
	font-family: 'Pretendard Variable';
	font-weight: 45 920;
	font-style: normal;
	font-display: swap;
	src: url('/assets/fonts/pretendard/woff2/PretendardVariable.woff2') format('woff2-variations');
}

* {
	font-family: 'Pretendard Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif !important;
}
```

### 방법 2: 각 템플릿에 직접 추가

각 `.tpl` 파일의 `<style>` 태그나 `<head>` 섹션에 추가:
```html
<link rel="stylesheet" href="/assets/fonts/pretendard/pretendard-global.css">
```

또는 인라인 스타일:
```html
<style>
@import url('/assets/fonts/pretendard/pretendard-global.css');
</style>
```

## 현재 적용 상태
- ✅ `login.tpl`: Pretendard 폰트 적용 완료

## 폰트 정보
- **이름**: Pretendard Variable
- **제작자**: Kil Hyung-jin
- **라이선스**: SIL Open Font License 1.1
- **리포지토리**: https://github.com/orioncactus/pretendard
