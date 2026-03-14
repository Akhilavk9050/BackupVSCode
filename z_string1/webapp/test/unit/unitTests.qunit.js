/* global QUnit */
// https://api.qunitjs.com/config/autostart/
QUnit.config.autostart = false;

sap.ui.require([
	"z_string1/test/unit/AllTests"
], function (Controller) {
	"use strict";
	QUnit.start();
});