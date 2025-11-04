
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
    return "<form role=\"form\" class=\"sso-oauth2-multiple-settings\">\n<div class=\"row mb-4\">\n<h5 class=\"fw-bold settings-header\">Connections</h5>\n<p class=\"lead\">\nThe following OAuth2 endpoints have been configured.\n</p>\n<table class=\"table small\" id=\"strategies\">\n<thead>\n<th>Name</th>\n<th>Enabled</th>\n<th>Callback URL <a href=\"#\" data-action=\"callback-help\"><i class=\"fa fa-question-circle\"></i></a></th>\n<th><span class=\"visually-hidden\">Actions</span></th>\n</thead>\n<tbody>\n" + 
      (guard((context != null && context['strategies'] != null) ? context['strategies']['length'] : null) ?
        "" :
        "\n<tr>\n<td colspan=\"4\">\n<div class=\"alert alert-info text-center mb-0\"><em>No OAuth2 endpoints configured.</em></div>\n</td>\n</tr>\n") + 
      "\n" + 
      compiled.blocks['strategies'](helpers, context, guard, iter, helper) + 
      "\n</tbody>\n<tfoot>\n<tr>\n<td colspan=\"4\">\n<button type=\"button\" class=\"btn btn-success btn-sm pull-right\" data-action=\"new\"><i class=\"fa fa-plus\"></i> New Endpoint</button>\n</td>\n</tr>\n</tfoot>\n</table>\n</div>\n<div class=\"row mb-4\">\n<h5 class=\"fw-bold settings-header\">Role to Group Associations</h5>\n<p>\nIf the OAuth2 provider sends back a <code>roles</code> property in the User Info endpoint,\nthe user can be assigned to a specific user group based on a configured association below.\n</p>\n<fieldset id=\"associations\">\n" + 
      compiled.blocks['associations'](helpers, context, guard, iter, helper) + 
      "\n</fieldset>\n<button type=\"button\" class=\"btn btn-primary\" data-action=\"add\">Add association</button>\n</div>\n<div class=\"row\">\n<hr />\n<button class=\"btn btn-primary\" id=\"save\" type=\"button\">Save</button>\n</div>\n</form>";
  }

  compiled.blocks = {
    'strategies': function strategies(helpers, context, guard, iter, helper) {
      var __escape = helpers.__escape;
      var value = context;
      return iter(guard((context != null) ? context['strategies'] : null), function each(key0, index, length, value) {
        var key = key0;
        return "\n<tr data-name=\"" + 
          __escape(guard((context != null && context['strategies'] != null && context['strategies'][key0] != null) ? context['strategies'][key0]['name'] : null)) + 
          "\">\n<td>" + 
          __escape(guard((context != null && context['strategies'] != null && context['strategies'][key0] != null) ? context['strategies'][key0]['name'] : null)) + 
          "</td>\n<td>\n" + 
          (guard((context != null && context['strategies'] != null && context['strategies'][key0] != null) ? context['strategies'][key0]['enabled'] : null) ?
            "&check;" :
            "&cross;") + 
          "\n</td>\n<td>" + 
          __escape(guard((context != null && context['strategies'] != null && context['strategies'][key0] != null) ? context['strategies'][key0]['callbackUrl'] : null)) + 
          "</td>\n<td class=\"text-end\">\n<a href=\"#\" data-action=\"edit\">Edit</a>\n&nbsp;&nbsp;&nbsp;\n<a href=\"#\" data-action=\"delete\" class=\"text-danger\">Delete</a>\n</td>\n</tr>\n";
      }, function alt() {
        return "";
      });
    },
    'associations': function associations(helpers, context, guard, iter, helper) {
      var __escape = helpers.__escape;
      var value = context;
      return iter(guard((context != null) ? context['associations'] : null), function each(key0, index, length, value) {
        var key = key0;
        return "\n<div class=\"mb-3 association\">\n<div class=\"input-group\">\n<input type=\"text\" name=\"roles\" class=\"form-control\" placeholder=\"Role\" value=\"" + 
          __escape(guard((context != null && context['associations'] != null && context['associations'][key0] != null) ? context['associations'][key0]['role'] : null)) + 
          "\" autocomplete=\"off\" " + 
          (guard((context != null && context['associations'] != null && context['associations'][key0] != null) ? context['associations'][key0]['role'] : null) ?
            "disabled" :
            "") + 
          ">\n<span class=\"input-group-addon\">&rarr;</span>\n<select class=\"form-control\" name=\"groups\" data-value=\"" + 
          __escape(guard((context != null && context['associations'] != null && context['associations'][key0] != null) ? context['associations'][key0]['group'] : null)) + 
          "\">\n" + 
          iter(guard((context != null) ? context['groupNames'] : null), function each(key1, index, length, value) {
            var key = key1;
            return "\n<option value=\"" + 
              __escape(guard(value)) + 
              "\">" + 
              __escape(guard(value)) + 
              "</option>\n";
          }, function alt() {
            return "";
          }) + 
          "\n</select>\n<span class=\"input-group-btn\">\n<button class=\"btn\" type=\"button\" data-action=\"remove\"><i class=\"fa fa-trash text-danger\"></i></button>\n</span>\n</div>\n</div>\n";
      }, function alt() {
        return "";
      });
    }
  };

  return compiled;
})
