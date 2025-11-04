<li class="nav-item mx-2 order-last order-md-first d-flex flex-column gap-2 align-items-center" role="menuitem">
<!-- Google 로그인 버튼 -->
<a class="social-idp-btn"
href="{relative_path}/auth/chaeumkeycloak?kc_idp_hint=google"
title="구글 로그인"
aria-label="구글 로그인"
rel="nofollow noopener noreferrer"
target="_top">
<img src="{relative_path}/uploads/system/login-icons/google-login-small.svg"
alt="구글"
class="social-idp-icon" />
</a>
<!-- Naver 로그인 버튼 (비활성화) -->
<a class="social-idp-btn inactive"
href="#"
title="네이버: 연동준비중"
aria-label="네이버: 연동준비중"
onclick="return false;"
style="opacity: 0.4 !important; cursor: not-allowed !important; pointer-events: none !important; filter: grayscale(100%) !important;">
<img src="{relative_path}/uploads/system/login-icons/naver-login-small.png"
alt="네이버"
class="social-idp-icon"
style="opacity: 0.4 !important;" />
</a>
</li>
<hr class="my-2 mx-2 visible-open">
{{{ if allowRegistration }}}
<li class="nav-item mx-2" title="[[global:register]]" role="menuitem">
<span class="text-xs visible-open">[[login:dont-have-account]]</span>
<a class="nav-link" href="{relative_path}/register" aria-label="[[global:register]]">
<span class="d-flex gap-2 align-items-center text-nowrap truncate-open">
<span class="position-relative">
<i class="fa fa-fw fa-user-plus"></i>
</span>
<span class="nav-text small visible-open fw-semibold">[[global:register]]</span>
</span>
</a>
</li>
<hr class="my-2 mx-2 visible-open">
{{{ end }}}
{{{ if config.searchEnabled }}}
{{{ if user.privileges.search:content }}}
<li component="sidebar/search" class="nav-item mx-2 search dropstart position-relative" title="[[global:header.search]]" role="menuitem">
<a component="search/button" id="search-button" href="#" role="button" class="nav-link d-flex gap-2 align-items-center text-truncate" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" aria-label="[[global:search]]">
<span>
<i class="fa fa-search fa-fw"></i>
</span>
<span class="nav-text small visible-open fw-semibold">[[global:search]]</span>
</a>
<div class="search-dropdown dropdown-menu p-2 shadow" role="menu">
<form component="search/form" id="search-form" class="d-flex justify-content-end align-items-center" role="search" method="GET">
<div component="search/fields" class="w-100" id="search-fields">
<div class="d-flex gap-1">
<input autocomplete="off" type="text" class="form-control" placeholder="[[global:search]]" name="query" value="" aria-label="[[search:type-to-search]]">
<a class="btn btn-ghost advanced-search-link p-2" href="{config.relative_path}/search" title="[[search:advanced-search]]">
<i class="fa fa-gears text-muted"></i>
</a>
</div>
<div id="quick-search-container" class="quick-search-container d-block mt-2 hidden">
<div class="form-check filter-category mb-2 ms-2">
<input class="form-check-input" type="checkbox" checked>
<label class="form-check-label name text-sm"></label>
</div>
<div class="text-center loading-indicator"><i class="fa fa-spinner fa-spin"></i></div>
<div class="quick-search-results-container"></div>
</div>
<button type="submit" class="btn btn-outline-secondary hide">[[global:search]]</button>
</div>
</form>
</div>
</li>
{{{ else }}}
<li component="sidebar/search" class="visible-open nav-item mx-2 search">
<div class="d-flex gap-2 py-1 px-2 align-items-center" title="[[themes/harmony:login-register-to-search]]">
<i class="fa fa-fw fa-search"></i>
<span class="nav-text visible-open text-xs">[[themes/harmony:login-register-to-search]]</span>
</div>
</li>
{{{ end }}}
{{{ end }}}