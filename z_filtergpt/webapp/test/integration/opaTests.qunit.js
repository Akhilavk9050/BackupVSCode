/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["zfiltergpt/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
