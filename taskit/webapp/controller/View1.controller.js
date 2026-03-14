sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast"],
  (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("taskit.controller.View1", {
      onInit() {},
      onPress: function () {
        debugger;
        var sName = this.byId("nameInput").getValue();
        if (!sName) {
          this.byId("txt").setText("Please enter your name");
          return; // stop execution
        }
        var sMsg = "Hello, " + sName + "!";
        this.byId("txt").setText(sMsg);
        MessageToast.show(sMsg);
      },
    });
  }
);
