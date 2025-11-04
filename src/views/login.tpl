<style>
/* Pretendard 폰트 로드 */
@font-face {
	font-family: 'Pretendard Variable';
	font-weight: 45 920;
	font-style: normal;
	font-display: swap;
	src: url('/assets/fonts/pretendard/woff2/PretendardVariable.woff2') format('woff2-variations');
}

/* 전역 폰트 설정 */
* {
	font-family: 'Pretendard Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif !important;
}

/* 로그인 페이지 전체 스타일 */
.page-login {
	background: #f8f9fa;
	min-height: 100vh;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 20px;
}

/* 모달 컨테이너 스타일 */
.login-modal-container {
	background: white;
	border-radius: 12px;
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
	width: 380px;
	max-width: 90%;
	padding: 32px;
	position: relative;
	animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
	from {
		opacity: 0;
		transform: translateY(-30px) scale(0.9);
	}
	to {
		opacity: 1;
		transform: translateY(0) scale(1);
	}
}

/* 제목 스타일 */
.login-modal-title {
	margin: 0 0 16px 0;
	font-size: 24px;
	font-weight: 600;
	color: #333;
	text-align: center;
}

/* 설명 텍스트 스타일 */
.login-modal-description {
	margin: 0 0 24px 0;
	font-size: 14px;
	color: #6c757d;
	text-align: center;
	line-height: 1.5;
	white-space: pre-line;
}

/* 소셜 버튼 컨테이너 */
.social-button-container {
	display: flex;
	flex-direction: column;
	gap: 12px;
}

/* 소셜 로그인 버튼 스타일 - React 컴포넌트와 동일 */
.social-login-btn {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 14px 16px;
	border: 1px solid #dee2e6;
	border-radius: 8px;
	background: white;
	font-size: 16px;
	font-weight: 500;
	text-decoration: none;
	gap: 12px;
	transition: all 0.2s ease;
	cursor: pointer;
	box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.social-login-btn:hover {
	transform: translateY(-1px);
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	text-decoration: none;
}

.social-login-btn:active {
	transform: translateY(0);
	box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

/* Google 버튼 스타일 */
.google-btn {
	color: #4285f4;
	border-color: #dee2e6;
}

.google-btn:hover {
	background: #f0f7ff;
	border-color: #4285f4;
	color: #4285f4;
}

/* Naver 버튼 스타일 */
.naver-btn {
	color: #03c75a;
	border-color: #dee2e6;
}

.naver-btn:hover {
	background: #f0fdf4;
	border-color: #03c75a;
	color: #03c75a;
}

/* 소셜 아이콘 */
.social-icon {
	width: 24px;
	height: 24px;
	object-fit: contain;
	flex-shrink: 0;
}

/* Divider 스타일 */
.login-divider {
	display: flex;
	align-items: center;
	margin: 20px 0;
}

.login-divider::before,
.login-divider::after {
	content: '';
	flex: 1;
	height: 1px;
	background: #dee2e6;
}

.login-divider span {
	padding: 0 12px;
	color: #6c757d;
	font-size: 13px;
}

/* 정보 텍스트 */
.login-info-text {
	text-align: center;
	font-size: 13px;
	color: #6c757d;
	margin: 16px 0 0 0;
	line-height: 1.5;
}

/* 작은 공지 */
.login-small-notice {
	margin-top: 8px;
	text-align: center;
	font-size: 11px;
	color: #98a2b3;
}

/* 로컬 로그인 폼 숨기기 */
#login-form {
	display: none !important;
}

/* 기존 NodeBB 레이아웃 오버라이드 */
.page-login .row.login {
	margin: 0;
	justify-content: center;
	align-items: center;
	min-height: 100vh;
}

.page-login [data-widget-area="header"],
.page-login [data-widget-area="sidebar"],
.page-login [data-widget-area="footer"] {
	display: none !important;
}
</style>

<div data-widget-area="header">
	{{{each widgets.header}}}
	{{widgets.header.html}}
	{{{end}}}
</div>
<div class="row login flex-fill">
	<div class="d-flex flex-column gap-2 {{{ if widgets.sidebar.length }}}col-lg-9 col-sm-12{{{ else }}}col-lg-12{{{ end }}}">
		<!-- 로컬 로그인 폼은 CSS로 숨김 처리됨 -->
		{{{ if allowLocalLogin }}}
		<div class="col-12 col-md-5 col-lg-3 px-md-0" style="display: none;">
			<div class="login-block">
				<form class="d-flex flex-column gap-3" role="form" method="post" id="login-form">
					<div class="mb-2 d-flex flex-column gap-2">
						<label for="username">{allowLoginWith}</label>
						<input class="form-control" type="text" placeholder="{allowLoginWith}" name="username" id="username" autocorrect="off" autocapitalize="off" autocomplete="nickname" value="{username}" aria-required="true"/>
					</div>

					<div class="mb-2 d-flex flex-column gap-2">
						<label for="password">[[user:password]]</label>
						<div>
							<input class="form-control" type="password" placeholder="[[user:password]]" name="password" id="password" autocomplete="current-password" autocapitalize="off" aria-required="true"/>
							<p id="caps-lock-warning" class="text-danger hidden text-sm mb-0 form-text" aria-live="polite" role="alert" aria-atomic="true">
								<i class="fa fa-exclamation-triangle"></i> [[login:caps-lock-enabled]]
							</p>
						</div>
						{{{ if allowPasswordReset }}}
						<div>
							<a id="reset-link" class="text-sm text-reset text-decoration-underline" href="{config.relative_path}/reset">[[login:forgot-password]]</a>
						</div>
						{{{ end }}}
					</div>

					{{{ each loginFormEntry }}}
					<div class="mb-2 loginFormEntry d-flex flex-column gap-2 {./styleName}">
						<label for="{./inputId}">{./label}</label>
						<div>{{./html}}</div>
					</div>
					{{{ end }}}

					<input type="hidden" name="_csrf" value="{config.csrf_token}" />
					<input type="hidden" name="noscript" id="noscript" value="true" />

					<button class="btn btn-primary" id="login" type="submit">[[global:login]]</button>

					<div class="form-check mb-2">
						<input class="form-check-input" type="checkbox" name="remember" id="remember" checked />
						<label class="form-check-label" for="remember">[[login:remember-me]]</label>
					</div>

					<div class="alert alert-danger {{{ if !error }}} hidden{{{ end }}}" id="login-error-notify" role="alert" aria-atomic="true">
						<strong>[[login:failed-login-attempt]]</strong>
						<p class="mb-0">{error}</p>
					</div>

					<hr/>

					{{{ if allowRegistration }}}
					<span class="text-sm">[[login:dont-have-account]]</span>
					<a class="btn btn-outline-light text-body" href="{config.relative_path}/register">[[register:register]]</a>
					{{{ end }}}
				</form>
			</div>
		</div>
		{{{ end }}}

		<!-- 모달 스타일 소셜 로그인 섹션 -->
		<div class="d-flex align-items-center justify-content-center" style="min-height: 100vh; padding: 20px;">
			<div class="login-modal-container">
				<h2 class="login-modal-title">한채움AI 연동 로그인</h2>
				
				<div class="social-button-container">
					<!-- Google 로그인 버튼 -->
					<a class="social-login-btn google-btn" 
					   rel="nofollow noopener noreferrer" 
					   target="_top" 
					   href="{config.relative_path}/auth/chaeumkeycloak?kc_idp_hint=google"
					   data-idp="google">
						<img src="{config.relative_path}/assets/uploads/system/login-icons/google-login-small.svg" 
						     alt="구글" 
						     class="social-icon" />
						<span>구글로 시작하기</span>
					</a>
					
					<!-- Naver 로그인 버튼 -->
					<a class="social-login-btn naver-btn" 
					   rel="nofollow noopener noreferrer" 
					   target="_top" 
					   href="{config.relative_path}/auth/chaeumkeycloak?kc_idp_hint=oauth2"
					   data-idp="oauth2">
						<img src="{config.relative_path}/assets/uploads/system/login-icons/naver-login-small.png" 
						     alt="네이버" 
						     class="social-icon" />
						<span>네이버로 시작하기</span>
					</a>
					<div class="login-small-notice">
						네이버 연동은 정식 버전에서 지원될 예정
					</div>
				</div>
				
				<div class="login-divider">
					<span>회원가입 후</span>
				</div>
				
				<p class="login-info-text">
					이메일로 Magic Link를 받아<br />
					비밀번호 없이 로그인할 수 있습니다
				</p>
			</div>
		</div>
	</div>
	<div data-widget-area="sidebar" class="col-lg-3 col-sm-12 {{{ if !widgets.sidebar.length }}}hidden{{{ end }}}">
		{{{each widgets.sidebar}}}
		{{widgets.sidebar.html}}
		{{{end}}}
	</div>
</div>
<div data-widget-area="footer">
	{{{each widgets.footer}}}
	{{widgets.footer.html}}
	{{{end}}}
</div>