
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
    return "<style>\n/* Pretendard 폰트 로드 */\n@font-face {\nfont-family: 'Pretendard Variable';\nfont-weight: 45 920;\nfont-style: normal;\nfont-display: swap;\nsrc: url('/assets/fonts/pretendard/woff2/PretendardVariable.woff2') format('woff2-variations');\n}\n/* 전역 폰트 설정 */\n* {\nfont-family: 'Pretendard Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif !important;\n}\n/* 로그인 페이지 전체 스타일 */\n.page-login {\nbackground: #f8f9fa;\nmin-height: 100vh;\ndisplay: flex;\nalign-items: center;\njustify-content: center;\npadding: 20px;\n}\n/* 모달 컨테이너 스타일 */\n.login-modal-container {\nbackground: white;\nborder-radius: 12px;\nbox-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);\nwidth: 380px;\nmax-width: 90%;\npadding: 32px;\nposition: relative;\nanimation: modalSlideIn 0.3s ease-out;\n}\n@keyframes modalSlideIn {\nfrom {\nopacity: 0;\ntransform: translateY(-30px) scale(0.9);\n}\nto {\nopacity: 1;\ntransform: translateY(0) scale(1);\n}\n}\n/* 제목 스타일 */\n.login-modal-title {\nmargin: 0 0 16px 0;\nfont-size: 24px;\nfont-weight: 600;\ncolor: #333;\ntext-align: center;\n}\n/* 설명 텍스트 스타일 */\n.login-modal-description {\nmargin: 0 0 24px 0;\nfont-size: 14px;\ncolor: #6c757d;\ntext-align: center;\nline-height: 1.5;\nwhite-space: pre-line;\n}\n/* 소셜 버튼 컨테이너 */\n.social-button-container {\ndisplay: flex;\nflex-direction: column;\ngap: 12px;\n}\n/* 소셜 로그인 버튼 스타일 - React 컴포넌트와 동일 */\n.social-login-btn {\ndisplay: flex;\nalign-items: center;\njustify-content: center;\npadding: 14px 16px;\nborder: 1px solid #dee2e6;\nborder-radius: 8px;\nbackground: white;\nfont-size: 16px;\nfont-weight: 500;\ntext-decoration: none;\ngap: 12px;\ntransition: all 0.2s ease;\ncursor: pointer;\nbox-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}\n.social-login-btn:hover {\ntransform: translateY(-1px);\nbox-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\ntext-decoration: none;\n}\n.social-login-btn:active {\ntransform: translateY(0);\nbox-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}\n/* Google 버튼 스타일 */\n.google-btn {\ncolor: #4285f4;\nborder-color: #dee2e6;\n}\n.google-btn:hover {\nbackground: #f0f7ff;\nborder-color: #4285f4;\ncolor: #4285f4;\n}\n/* Naver 버튼 스타일 */\n.naver-btn {\ncolor: #03c75a;\nborder-color: #dee2e6;\n}\n.naver-btn:hover {\nbackground: #f0fdf4;\nborder-color: #03c75a;\ncolor: #03c75a;\n}\n/* 소셜 아이콘 */\n.social-icon {\nwidth: 24px;\nheight: 24px;\nobject-fit: contain;\nflex-shrink: 0;\n}\n/* Divider 스타일 */\n.login-divider {\ndisplay: flex;\nalign-items: center;\nmargin: 20px 0;\n}\n.login-divider::before,\n.login-divider::after {\ncontent: '';\nflex: 1;\nheight: 1px;\nbackground: #dee2e6;\n}\n.login-divider span {\npadding: 0 12px;\ncolor: #6c757d;\nfont-size: 13px;\n}\n/* 정보 텍스트 */\n.login-info-text {\ntext-align: center;\nfont-size: 13px;\ncolor: #6c757d;\nmargin: 16px 0 0 0;\nline-height: 1.5;\n}\n/* 작은 공지 */\n.login-small-notice {\nmargin-top: 8px;\ntext-align: center;\nfont-size: 11px;\ncolor: #98a2b3;\n}\n/* 로컬 로그인 폼 숨기기 */\n#login-form {\ndisplay: none !important;\n}\n/* 기존 NodeBB 레이아웃 오버라이드 */\n.page-login .row.login {\nmargin: 0;\njustify-content: center;\nalign-items: center;\nmin-height: 100vh;\n}\n.page-login [data-widget-area=\"header\"],\n.page-login [data-widget-area=\"sidebar\"],\n.page-login [data-widget-area=\"footer\"] {\ndisplay: none !important;\n}\n</style>\n<div data-widget-area=\"header\">\n" + 
      compiled.blocks['widgets.header'](helpers, context, guard, iter, helper) + 
      "\n</div>\n<div class=\"row login flex-fill\">\n<div class=\"d-flex flex-column gap-2 " + 
      (guard((context != null && context['widgets'] != null && context['widgets']['sidebar'] != null) ? context['widgets']['sidebar']['length'] : null) ?
        "col-lg-9 col-sm-12" :
        "col-lg-12") + 
      "\">\n<!-- 로컬 로그인 폼은 CSS로 숨김 처리됨 -->\n" + 
      (guard((context != null) ? context['allowLocalLogin'] : null) ?
        "\n<div class=\"col-12 col-md-5 col-lg-3 px-md-0\" style=\"display: none;\">\n<div class=\"login-block\">\n<form class=\"d-flex flex-column gap-3\" role=\"form\" method=\"post\" id=\"login-form\">\n<div class=\"mb-2 d-flex flex-column gap-2\">\n<label for=\"username\">" + 
          __escape(guard((context != null) ? context['allowLoginWith'] : null)) + 
          "</label>\n<input class=\"form-control\" type=\"text\" placeholder=\"" + 
          __escape(guard((context != null) ? context['allowLoginWith'] : null)) + 
          "\" name=\"username\" id=\"username\" autocorrect=\"off\" autocapitalize=\"off\" autocomplete=\"nickname\" value=\"" + 
          __escape(guard((context != null) ? context['username'] : null)) + 
          "\" aria-required=\"true\"/>\n</div>\n<div class=\"mb-2 d-flex flex-column gap-2\">\n<label for=\"password\">[[user:password]]</label>\n<div>\n<input class=\"form-control\" type=\"password\" placeholder=\"[[user:password]]\" name=\"password\" id=\"password\" autocomplete=\"current-password\" autocapitalize=\"off\" aria-required=\"true\"/>\n<p id=\"caps-lock-warning\" class=\"text-danger hidden text-sm mb-0 form-text\" aria-live=\"polite\" role=\"alert\" aria-atomic=\"true\">\n<i class=\"fa fa-exclamation-triangle\"></i> [[login:caps-lock-enabled]]\n</p>\n</div>\n" + 
          (guard((context != null) ? context['allowPasswordReset'] : null) ?
            "\n<div>\n<a id=\"reset-link\" class=\"text-sm text-reset text-decoration-underline\" href=\"" + 
              __escape(guard((context != null && context['config'] != null) ? context['config']['relative_path'] : null)) + 
              "/reset\">[[login:forgot-password]]</a>\n</div>\n" :
            "") + 
          "\n</div>\n" + 
          compiled.blocks['loginFormEntry'](helpers, context, guard, iter, helper) + 
          "\n<input type=\"hidden\" name=\"_csrf\" value=\"" + 
          __escape(guard((context != null && context['config'] != null) ? context['config']['csrf_token'] : null)) + 
          "\" />\n<input type=\"hidden\" name=\"noscript\" id=\"noscript\" value=\"true\" />\n<button class=\"btn btn-primary\" id=\"login\" type=\"submit\">[[global:login]]</button>\n<div class=\"form-check mb-2\">\n<input class=\"form-check-input\" type=\"checkbox\" name=\"remember\" id=\"remember\" checked />\n<label class=\"form-check-label\" for=\"remember\">[[login:remember-me]]</label>\n</div>\n<div class=\"alert alert-danger " + 
          (guard((context != null) ? context['error'] : null) ?
            "" :
            " hidden") + 
          "\" id=\"login-error-notify\" role=\"alert\" aria-atomic=\"true\">\n<strong>[[login:failed-login-attempt]]</strong>\n<p class=\"mb-0\">" + 
          __escape(guard((context != null) ? context['error'] : null)) + 
          "</p>\n</div>\n<hr/>\n" + 
          (guard((context != null) ? context['allowRegistration'] : null) ?
            "\n<span class=\"text-sm\">[[login:dont-have-account]]</span>\n<a class=\"btn btn-outline-light text-body\" href=\"" + 
              __escape(guard((context != null && context['config'] != null) ? context['config']['relative_path'] : null)) + 
              "/register\">[[register:register]]</a>\n" :
            "") + 
          "\n</form>\n</div>\n</div>\n" :
        "") + 
      "\n<!-- 모달 스타일 소셜 로그인 섹션 -->\n<div class=\"d-flex align-items-center justify-content-center\" style=\"min-height: 100vh; padding: 20px;\">\n<div class=\"login-modal-container\">\n<h2 class=\"login-modal-title\">한채움AI 연동 로그인</h2>\n<div class=\"social-button-container\">\n<!-- Google 로그인 버튼 -->\n<a class=\"social-login-btn google-btn\"\nrel=\"nofollow noopener noreferrer\"\ntarget=\"_top\"\nhref=\"" + 
      __escape(guard((context != null && context['config'] != null) ? context['config']['relative_path'] : null)) + 
      "/auth/chaeumkeycloak?kc_idp_hint=google\"\ndata-idp=\"google\">\n<img src=\"" + 
      __escape(guard((context != null && context['config'] != null) ? context['config']['relative_path'] : null)) + 
      "/assets/uploads/system/login-icons/google-login-small.svg\"\nalt=\"구글\"\nclass=\"social-icon\" />\n<span>구글로 시작하기</span>\n</a>\n<!-- Naver 로그인 버튼 -->\n<a class=\"social-login-btn naver-btn\"\nrel=\"nofollow noopener noreferrer\"\ntarget=\"_top\"\nhref=\"" + 
      __escape(guard((context != null && context['config'] != null) ? context['config']['relative_path'] : null)) + 
      "/auth/chaeumkeycloak?kc_idp_hint=oauth2\"\ndata-idp=\"oauth2\">\n<img src=\"" + 
      __escape(guard((context != null && context['config'] != null) ? context['config']['relative_path'] : null)) + 
      "/assets/uploads/system/login-icons/naver-login-small.png\"\nalt=\"네이버\"\nclass=\"social-icon\" />\n<span>네이버로 시작하기</span>\n</a>\n<div class=\"login-small-notice\">\n네이버 연동은 정식 버전에서 지원될 예정\n</div>\n</div>\n<div class=\"login-divider\">\n<span>회원가입 후</span>\n</div>\n<p class=\"login-info-text\">\n이메일로 Magic Link를 받아<br />\n비밀번호 없이 로그인할 수 있습니다\n</p>\n</div>\n</div>\n</div>\n<div data-widget-area=\"sidebar\" class=\"col-lg-3 col-sm-12 " + 
      (guard((context != null && context['widgets'] != null && context['widgets']['sidebar'] != null) ? context['widgets']['sidebar']['length'] : null) ?
        "" :
        "hidden") + 
      "\">\n" + 
      compiled.blocks['widgets.sidebar'](helpers, context, guard, iter, helper) + 
      "\n</div>\n</div>\n<div data-widget-area=\"footer\">\n" + 
      compiled.blocks['widgets.footer'](helpers, context, guard, iter, helper) + 
      "\n</div>";
  }

  compiled.blocks = {
    'widgets.header': function widgetsheader(helpers, context, guard, iter, helper) {
      var __escape = helpers.__escape;
      var value = context;
      return iter(guard((context != null && context['widgets'] != null) ? context['widgets']['header'] : null), function each(key0, index, length, value) {
        var key = key0;
        return "\n" + 
          guard((context != null && context['widgets'] != null && context['widgets']['header'] != null && context['widgets']['header'][key0] != null) ? context['widgets']['header'][key0]['html'] : null) + 
          "\n";
      }, function alt() {
        return "";
      });
    },
    'loginFormEntry': function loginFormEntry(helpers, context, guard, iter, helper) {
      var __escape = helpers.__escape;
      var value = context;
      return iter(guard((context != null) ? context['loginFormEntry'] : null), function each(key0, index, length, value) {
        var key = key0;
        return "\n<div class=\"mb-2 loginFormEntry d-flex flex-column gap-2 " + 
          __escape(guard((context != null && context['loginFormEntry'] != null && context['loginFormEntry'][key0] != null) ? context['loginFormEntry'][key0]['styleName'] : null)) + 
          "\">\n<label for=\"" + 
          __escape(guard((context != null && context['loginFormEntry'] != null && context['loginFormEntry'][key0] != null) ? context['loginFormEntry'][key0]['inputId'] : null)) + 
          "\">" + 
          __escape(guard((context != null && context['loginFormEntry'] != null && context['loginFormEntry'][key0] != null) ? context['loginFormEntry'][key0]['label'] : null)) + 
          "</label>\n<div>" + 
          guard((context != null && context['loginFormEntry'] != null && context['loginFormEntry'][key0] != null) ? context['loginFormEntry'][key0]['html'] : null) + 
          "</div>\n</div>\n";
      }, function alt() {
        return "";
      });
    },
    'widgets.sidebar': function widgetssidebar(helpers, context, guard, iter, helper) {
      var __escape = helpers.__escape;
      var value = context;
      return iter(guard((context != null && context['widgets'] != null) ? context['widgets']['sidebar'] : null), function each(key0, index, length, value) {
        var key = key0;
        return "\n" + 
          guard((context != null && context['widgets'] != null && context['widgets']['sidebar'] != null && context['widgets']['sidebar'][key0] != null) ? context['widgets']['sidebar'][key0]['html'] : null) + 
          "\n";
      }, function alt() {
        return "";
      });
    },
    'widgets.footer': function widgetsfooter(helpers, context, guard, iter, helper) {
      var __escape = helpers.__escape;
      var value = context;
      return iter(guard((context != null && context['widgets'] != null) ? context['widgets']['footer'] : null), function each(key0, index, length, value) {
        var key = key0;
        return "\n" + 
          guard((context != null && context['widgets'] != null && context['widgets']['footer'] != null && context['widgets']['footer'][key0] != null) ? context['widgets']['footer'][key0]['html'] : null) + 
          "\n";
      }, function alt() {
        return "";
      });
    }
  };

  return compiled;
})
