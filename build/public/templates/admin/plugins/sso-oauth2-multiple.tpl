<div class="acp-page-container">
<div component="settings/main/header" class="row border-bottom py-2 m-0 sticky-top acp-page-main-header align-items-center">
<div class="col-12 col-md-8 px-0 mb-1 mb-md-0">
<h4 class="fw-bold tracking-tight mb-0">{title}</h4>
</div>
<div class="col-12 col-md-4 px-0 px-md-3">
<button id="save" class="btn btn-primary btn-sm fw-semibold ff-secondary w-100 text-center text-nowrap">[[admin/admin:save-changes]]</button>
</div>
</div>
<div class="row m-0">
<div id="spy-container" class="col-12 col-md-8 px-0 mb-4" tabindex="0">
<form role="form" class="sso-oauth2-multiple-settings">
<div class="mb-4">
<h5 class="fw-bold tracking-tight settings-header">Connections</h5>
<p class="lead">
The following OAuth2 endpoints have been configured.
</p>
<table class="table small" id="strategies">
<thead>
<th>Name</th>
<th>Enabled</th>
<th>Callback URL <a href="#" data-action="callback-help"><i class="fa fa-question-circle"></i></a></th>
<th><span class="visually-hidden">Actions</span></th>
</thead>
<tbody>
{{{ if !strategies.length }}}
<tr>
<td colspan="4">
<div class="alert alert-info text-center mb-0"><em>No OAuth2 endpoints configured.</em></div>
</td>
</tr>
{{{ end }}}
{{{ each strategies }}}
<tr data-name="{./name}">
<td>{./name}</td>
<td>
{{{ if ./enabled }}}&check;{{{ else }}}&cross;{{{ end }}}
</td>
<td class="text-break user-select-all">{./callbackUrl}</td>
<td class="text-end">
<a href="#" data-action="edit">Edit</a>
&nbsp;&nbsp;&nbsp;
<a href="#" data-action="delete" class="text-danger">Delete</a>
</td>
</tr>
{{{ end }}}
</tbody>
<tfoot>
<tr>
<td colspan="4">
<button type="button" class="btn btn-success btn-sm pull-right" data-action="new"><i class="fa fa-plus"></i> New Endpoint</button>
</td>
</tr>
</tfoot>
</table>
</div>
<div class="mb-4">
<h5 class="fw-bold tracking-tight settings-header">Role to Group Associations</h5>
<p>
If the OAuth2 provider sends back a <code>roles</code> property in the User Info endpoint,
the user can be assigned to a specific user group based on a configured association below.
</p>
<fieldset id="associations">
{{{ each associations }}}
<div class="mb-3 association">
<div class="input-group">
<input type="text" name="roles" class="form-control" placeholder="Role" value="{./role}" autocomplete="off" {{{ if ./role }}}disabled{{{ end }}}>
<span class="input-group-text">&rarr;</span>
<select class="form-control" name="groups" data-value="{./group}">
{{{ each groupNames }}}
<option value="{@value}">{@value}</option>
{{{ end }}}
</select>
<button class="btn" type="button" data-action="remove"><i class="fa fa-trash text-danger"></i></button>
</div>
</div>
{{{ end }}}
</fieldset>
<button type="button" class="btn btn-primary" data-action="add">Add association</button>
</div>
</form>
</div>
<div class="col-md-4 d-none d-md-block px-3 hidden" component="settings/toc">
<div class="sticky-top" style="top: 4.0rem;">
<div class="fw-bold text-xs text-muted mb-1">[[admin/settings/general:on-this-page]]</div>
<nav id="settings-navbar" class="h-100 flex-column align-items-stretch">
<nav class="nav nav-pills flex-column gap-2" component="settings/toc/list">
<!-- this is filled by public/src/admin/settings.js populateTOC function -->
</nav>
</nav>
</div>
</div>
</div>
</div>