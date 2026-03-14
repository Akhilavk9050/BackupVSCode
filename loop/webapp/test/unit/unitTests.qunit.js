/* global QUnit */
// https://api.qunitjs.com/config/autostart/
QUnit.config.autostart = false;

sap.ui.require([
	"loop/test/unit/AllTests"
], function (Controller) {
	"use strict";
	QUnit.start();
});