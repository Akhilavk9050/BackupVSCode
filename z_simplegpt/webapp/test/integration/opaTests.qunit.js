/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["zsimplegpt/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
