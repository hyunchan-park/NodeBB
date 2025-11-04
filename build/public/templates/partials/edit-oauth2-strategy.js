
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
    return "<form role=\"form\">\n<div class=\"row\">\n<div class=\"col-sm-6\">\n<div class=\"form-check form-switch\">\n<input type=\"checkbox\" class=\"form-check-input\" id=\"enabled\" name=\"enabled\" " + 
      (guard((context != null) ? context['enabled'] : null) ?
        "checked" :
        "") + 
      ">\n<label for=\"enabled\" class=\"form-check-label\">Enabled</label>\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"name\">Name</label>\n<input type=\"text\" id=\"name\" name=\"name\" title=\"Name\" class=\"form-control\" placeholder=\"Name\" value=\"" + 
      __escape(guard((context != null) ? context['name'] : null)) + 
      "\" " + 
      (guard((context != null) ? context['name'] : null) ?
        "readonly" :
        "") + 
      ">\n<p class=\"form-text\">\nEnter something unique to your OAuth provider in lowercase, like <code>github</code>, or <code>nodebb</code>.\n</p>\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"domain\">Domain</label>\n<div class=\"input-group\">\n<input type=\"text\" id=\"domain\" name=\"domain\" title=\"domain\" class=\"form-control\" placeholder=\"foo.example.org\">\n<span class=\"input-group-text text-success d-none\" id=\"discovery-success\">&check;</span>\n<span class=\"input-group-text text-warning d-none\" id=\"discovery-failure\">&cross;</span>\n</div>\n<p class=\"form-text\">\n<strong>Optional</strong> — fill in a domain to automatically discover the URLs if provided by the server.\n</p>\n</div>\n<hr />\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"faIcon\">FontAwesome Icon</label>\n<input type=\"text\" id=\"name\" name=\"faIcon\" title=\"Name\" class=\"form-control\" placeholder=\"FontAwesome Icon\" value=\"" + 
      __escape(guard((context != null) ? context['faIcon'] : null)) + 
      "\">\n<p class=\"form-text\">\n<strong>Optional</strong> — enter the name of the FontAwesome icon you wish to use in the login/register button.\nIf none is set, then <i class=\"fa fa-right-to-bracket\"></i> will be used.\n</p>\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"loginLabel\">&quot;Login&quot; Label Text</label>\n<input type=\"text\" id=\"name\" name=\"loginLabel\" title=\"Name\" class=\"form-control\" placeholder=\"Log in via...\" value=\"" + 
      __escape(guard((context != null) ? context['loginLabel'] : null)) + 
      "\">\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"registerLabel\">&quot;Register&quot; Label Text</label>\n<input type=\"text\" id=\"name\" name=\"registerLabel\" title=\"Name\" class=\"form-control\" placeholder=\"Register via...\" value=\"" + 
      __escape(guard((context != null) ? context['registerLabel'] : null)) + 
      "\">\n</div>\n</div>\n<div class=\"col-sm-6\">\n<fieldset id=\"details\">\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"authUrl\">Authorization URL</label>\n<input type=\"text\" id=\"authUrl\" name=\"authUrl\" title=\"Authorization URL\" class=\"form-control\" placeholder=\"https://...\" value=\"" + 
      __escape(guard((context != null) ? context['authUrl'] : null)) + 
      "\">\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"tokenUrl\">Token URL</label>\n<input type=\"text\" id=\"tokenUrl\" name=\"tokenUrl\" title=\"Token URL\" class=\"form-control\" placeholder=\"https://...\" value=\"" + 
      __escape(guard((context != null) ? context['tokenUrl'] : null)) + 
      "\">\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"id\">Client ID</label>\n<input type=\"text\" id=\"id\" name=\"id\" title=\"Client ID\" class=\"form-control\" value=\"" + 
      __escape(guard((context != null) ? context['id'] : null)) + 
      "\">\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"secret\">Client Secret</label>\n<input type=\"text\" id=\"secret\" name=\"secret\" title=\"Client Secret\" class=\"form-control\" value=\"" + 
      __escape(guard((context != null) ? context['secret'] : null)) + 
      "\">\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"userRoute\">User Info URL</label>\n<input type=\"text\" id=\"userRoute\" name=\"userRoute\" title=\"User Info URL\" class=\"form-control\" placeholder=\"/userinfo\" value=\"" + 
      __escape(guard((context != null) ? context['userRoute'] : null)) + 
      "\">\n<p class=\"form-text\">\nIf a relative path is specified here, we will assume the hostname from the authorization URL.\n</p>\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"scope\">Scope</label>\n<input type=\"text\" id=\"scope\" name=\"scope\" title=\"User Info URL\" class=\"form-control\" placeholder=\"openid email profile\" value=\"" + 
      __escape(guard((context != null) ? context['scope'] : null)) + 
      "\">\n<p class=\"form-text\">\nScopes are used to limit the information returned by the user info URL to only that which is necessary.\nDifferent implementations use different values.\n</p>\n<p class=\"form-text\">\n<strong>Default</strong> &mdash; <code>openid email profile</code>\n</p>\n</div>\n</fieldset>\n</div>\n</div>\n<div class=\"row border-top mt-3 pt-3\">\n<div class=\"col-12\">\n<details>\n<summary>\n<div class=\"d-inline-flex flex-column\">\n<h6>Adjustments</h6>\n<p class=\"form-text\">\nOccasionally, some providers may have slightly different implementations that require adjustments on this end.\nWe offer some common adjustments below.\n</p>\n</div>\n</summary>\n<div class=\"row\">\n<div class=\"col-sm-6\">\n<div class=\"form-check form-switch mb-3\">\n<input type=\"checkbox\" class=\"form-check-input\" id=\"usernameViaEmail\" name=\"usernameViaEmail\" " + 
      ((guard((context != null) ? context['usernameViaEmail'] : null) == "1") ?
        "checked" :
        "") + 
      ">\n<label for=\"usernameViaEmail\" class=\"form-check-label\">Fall back to email as username if no username available (e.g. <code><strong>username</strong>@example.org</code>).</label>\n</div>\n<div class=\"form-check form-switch mb-3\">\n<input type=\"checkbox\" class=\"form-check-input\" id=\"forceUsernameViaEmail\" name=\"forceUsernameViaEmail\" " + 
      ((guard((context != null) ? context['forceUsernameViaEmail'] : null) == "1") ?
        "checked" :
        "") + 
      ">\n<label for=\"forceUsernameViaEmail\" class=\"form-check-label\">Use email as username <span class=\"form-text text-danger\">(supercedes previous option).</span></label>\n</div>\n<div class=\"form-check form-switch mb-3\">\n<input type=\"checkbox\" class=\"form-check-input\" id=\"trustEmailVerified\" name=\"trustEmailVerified\" " + 
      ((guard((context != null) ? context['trustEmailVerified'] : null) == "1") ?
        "checked" :
        "") + 
      ">\n<label for=\"trustEmailVerified\" class=\"form-check-label\">Automatically confirm emails when <code>email_verified</code> is true.</code></label>\n</div>\n<div class=\"mb-3\">\n<label class=\"form-label\" for=\"idKey\">Alternative <code>id</code> key</label>\n<input type=\"text\" id=\"idKey\" name=\"idKey\" title=\"Alternative id key\" class=\"form-control\" placeholder=\"e.g. auth0Id\" value=\"" + 
      __escape(guard((context != null) ? context['idKey'] : null)) + 
      "\">\n<p class=\"form-text\">\nThe properties <code>id</code> and <code>sub</code> are normally used.\nIn case you wish to use an alternative key returned in the User Info URL as the key, enter it here.\nIf that field is empty or missing, then we will fall back to the defaults.\n</p>\n</div>\n</div>\n<div class=\"col-sm-6\">\n<label class=\"form-label mb-2\">Synchronize profile data</label>\n<div class=\"form-check form-switch mb-3\">\n<input type=\"checkbox\" class=\"form-check-input\" id=\"syncFullname\" name=\"syncFullname\" " + 
      ((guard((context != null) ? context['syncFullname'] : null) == "1") ?
        "checked" :
        "") + 
      ">\n<label for=\"syncFullname\" class=\"form-check-label\">Full Name</label>\n</div>\n<div class=\"form-check form-switch mb-3\">\n<input type=\"checkbox\" class=\"form-check-input\" id=\"syncPicture\" name=\"syncPicture\" " + 
      ((guard((context != null) ? context['syncPicture'] : null) == "1") ?
        "checked" :
        "") + 
      ">\n<label for=\"syncPicture\" class=\"form-check-label\">Picture</label>\n</div>\n</div>\n</div>\n</details>\n</div>\n</div>\n</form>";
  }

  compiled.blocks = {
    
  };

  return compiled;
})
