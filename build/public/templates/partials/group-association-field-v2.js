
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
    return "<div class=\"mb-3 association\">\n<div class=\"input-group\">\n<input type=\"text\" name=\"roles\" class=\"form-control\" placeholder=\"Role\" value=\"" + 
      __escape(guard((context != null) ? context['role'] : null)) + 
      "\" autocomplete=\"off\" " + 
      (guard((context != null) ? context['role'] : null) ?
        "disabled" :
        "") + 
      ">\n<span class=\"input-group-addon\">&rarr;</span>\n<select class=\"form-control\" name=\"groups\" data-value=\"" + 
      __escape(guard((context != null) ? context['group'] : null)) + 
      "\">\n" + 
      compiled.blocks['groupNames'](helpers, context, guard, iter, helper) + 
      "\n</select>\n<span class=\"input-group-btn\">\n<button class=\"btn\" type=\"button\" data-action=\"remove\"><i class=\"fa fa-trash text-danger\"></i></button>\n</span>\n</div>\n</div>";
  }

  compiled.blocks = {
    'groupNames': function groupNames(helpers, context, guard, iter, helper) {
      var __escape = helpers.__escape;
      var value = context;
      return iter(guard((context != null) ? context['groupNames'] : null), function each(key0, index, length, value) {
        var key = key0;
        return "\n<option value=\"" + 
          __escape(guard(value)) + 
          "\">" + 
          __escape(guard(value)) + 
          "</option>\n";
      }, function alt() {
        return "";
      });
    }
  };

  return compiled;
})
