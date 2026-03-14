/*global QUnit*/

sap.ui.define([
	"comsapfiori/newproject/controller/newView1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("newView1 Controller");

	QUnit.test("I should test the newView1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
