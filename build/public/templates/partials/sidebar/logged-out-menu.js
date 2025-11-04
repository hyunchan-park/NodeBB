
(function (factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else if (typeof define === 'function' && define.amd) {
    define(factory);
  }
})(function () {
  function compiled(helpers, context, guard, iter, helper) {
    var __escape = helpers.__escape;
    var value = context;
    return "<li class=\"nav-item mx-2 order-last order-md-first d-flex flex-column gap-2 align-items-center\" role=\"menuitem\">\n<!-- Google 로그인 버튼 -->\n<a class=\"social-idp-btn\"\nhref=\"" + 
      __escape(guard((context != null) ? context['relative_path'] : null)) + 
      "/auth/chaeumkeycloak?kc_idp_hint=google\"\ntitle=\"구글 로그인\"\naria-label=\"구글 로그인\"\nrel=\"nofollow noopener noreferrer\"\ntarget=\"_top\">\n<img src=\"" + 
      __escape(guard((context != null) ? context['relative_path'] : null)) + 
      "/uploads/system/login-icons/google-login-small.svg\"\nalt=\"구글\"\nclass=\"social-idp-icon\" />\n</a>\n<!-- Naver 로그인 버튼 (비활성화) -->\n<a class=\"social-idp-btn inactive\"\nhref=\"#\"\ntitle=\"네이버: 연동준비중\"\naria-label=\"네이버: 연동준비중\"\nonclick=\"return false;\"\nstyle=\"opacity: 0.4 !important; cursor: not-allowed !important; pointer-events: none !important; filter: grayscale(100%) !important;\">\n<img src=\"" + 
      __escape(guard((context != null) ? context['relative_path'] : null)) + 
      "/uploads/system/login-icons/naver-login-small.png\"\nalt=\"네이버\"\nclass=\"social-idp-icon\"\nstyle=\"opacity: 0.4 !important;\" />\n</a>\n</li>\n<hr class=\"my-2 mx-2 visible-open\">\n" + 
      (guard((context != null) ? context['allowRegistration'] : null) ?
        "\n<li class=\"nav-item mx-2\" title=\"[[global:register]]\" role=\"menuitem\">\n<span class=\"text-xs visible-open\">[[login:dont-have-account]]</span>\n<a class=\"nav-link\" href=\"" + 
          __escape(guard((context != null) ? context['relative_path'] : null)) + 
          "/register\" aria-label=\"[[global:register]]\">\n<span class=\"d-flex gap-2 align-items-center text-nowrap truncate-open\">\n<span class=\"position-relative\">\n<i class=\"fa fa-fw fa-user-plus\"></i>\n</span>\n<span class=\"nav-text small visible-open fw-semibold\">[[global:register]]</span>\n</span>\n</a>\n</li>\n<hr class=\"my-2 mx-2 visible-open\">\n" :
        "") + 
      "\n" + 
      (guard((context != null && context['config'] != null) ? context['config']['searchEnabled'] : null) ?
        "\n" + 
          (guard((context != null && context['user'] != null && context['user']['privileges'] != null) ? context['user']['privileges']['search:content'] : null) ?
            "\n<li component=\"sidebar/search\" class=\"nav-item mx-2 search dropstart position-relative\" title=\"[[global:header.search]]\" role=\"menuitem\">\n<a component=\"search/button\" id=\"search-button\" href=\"#\" role=\"button\" class=\"nav-link d-flex gap-2 align-items-center text-truncate\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\" aria-label=\"[[global:search]]\">\n<span>\n<i class=\"fa fa-search fa-fw\"></i>\n</span>\n<span class=\"nav-text small visible-open fw-semibold\">[[global:search]]</span>\n</a>\n<div class=\"search-dropdown dropdown-menu p-2 shadow\" role=\"menu\">\n<form component=\"search/form\" id=\"search-form\" class=\"d-flex justify-content-end align-items-center\" role=\"search\" method=\"GET\">\n<div component=\"search/fields\" class=\"w-100\" id=\"search-fields\">\n<div class=\"d-flex gap-1\">\n<input autocomplete=\"off\" type=\"text\" class=\"form-control\" placeholder=\"[[global:search]]\" name=\"query\" value=\"\" aria-label=\"[[search:type-to-search]]\">\n<a class=\"btn btn-ghost advanced-search-link p-2\" href=\"" + 
              __escape(guard((context != null && context['config'] != null) ? context['config']['relative_path'] : null)) + 
              "/search\" title=\"[[search:advanced-search]]\">\n<i class=\"fa fa-gears text-muted\"></i>\n</a>\n</div>\n<div id=\"quick-search-container\" class=\"quick-search-container d-block mt-2 hidden\">\n<div class=\"form-check filter-category mb-2 ms-2\">\n<input class=\"form-check-input\" type=\"checkbox\" checked>\n<label class=\"form-check-label name text-sm\"></label>\n</div>\n<div class=\"text-center loading-indicator\"><i class=\"fa fa-spinner fa-spin\"></i></div>\n<div class=\"quick-search-results-container\"></div>\n</div>\n<button type=\"submit\" class=\"btn btn-outline-secondary hide\">[[global:search]]</button>\n</div>\n</form>\n</div>\n</li>\n" :
            "\n<li component=\"sidebar/search\" class=\"visible-open nav-item mx-2 search\">\n<div class=\"d-flex gap-2 py-1 px-2 align-items-center\" title=\"[[themes/harmony:login-register-to-search]]\">\n<i class=\"fa fa-fw fa-search\"></i>\n<span class=\"nav-text visible-open text-xs\">[[themes/harmony:login-register-to-search]]</span>\n</div>\n</li>\n") + 
          "\n" :
        "");
  }

  compiled.blocks = {
    
  };

  return compiled;
})
