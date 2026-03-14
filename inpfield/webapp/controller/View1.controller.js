sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast"],
  (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("inpfield.controller.View1", {
      onInit() {},
      onShowText: function () {
        var stext = this.byId("myinput").getValue();
        MessageToast.show(stext);
      },
      onShowText1: function () {
        var stext = this.byId("myinput1").getValue();
        this.byId("text1").setValue(stext);
      },
    });
  }
);
