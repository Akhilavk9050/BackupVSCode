/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["zapprovalapp/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
