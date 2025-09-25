/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"clerk_new/zfleet_clerk_new/test/integration/AllJourneys"
	], function () {
		QUnit.start();
	});
});