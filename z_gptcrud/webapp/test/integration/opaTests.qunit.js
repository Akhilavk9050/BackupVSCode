/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["zgptcrud/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
