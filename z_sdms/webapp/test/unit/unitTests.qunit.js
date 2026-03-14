/* global QUnit */
// https://api.qunitjs.com/config/autostart/
QUnit.config.autostart = false;

sap.ui.require([
	"comsapfiorisdms/z_sdms/test/unit/AllTests"
], function (Controller) {
	"use strict";
	QUnit.start();
});