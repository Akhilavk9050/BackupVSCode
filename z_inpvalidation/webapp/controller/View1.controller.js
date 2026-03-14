sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast"],
  (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("zinpvalidation.controller.View1", {
      onInit() {},
      onSave: function () {
        var oInput = this.byId("empName");
        var sValue = oInput.getValue().trim();
        if (sValue === "") {
          oInput.setValueState("Error");
          oInput.setValueStateText("Name is required");
          //MessageToast.show("⚠️ Please enter a name");
        } else {
          oInput.setValueState("None");
          MessageToast.show("✅ Name is valid: " + sValue);
        }
      },
    });
  }
);
