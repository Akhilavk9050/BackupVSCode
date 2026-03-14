sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zinputvalue.controller.View1", {
        onInit() {
             var oModel = new sap.ui.model.json.JSONModel({
                ValueLiveUpdate: false,  // switch default OFF
                InputValue: ""           // input field value
            });
            this.getView().setModel(oModel);
        },
        onLiveChange: function (oEvent) {
            // Get the Input's current value directly
            var sValue = oEvent.getParameter("value");

            // Update the label text for oInput.getValue()
            this.byId("getValue").setText(sValue);
        }
    });
});