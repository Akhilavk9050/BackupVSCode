/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["ztasklist/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
