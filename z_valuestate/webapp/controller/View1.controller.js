sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
  ],
  (Controller, MessageBox, JSONModel) => {
    "use strict";

    return Controller.extend("zvaluestate.controller.View1", {
      onInit() {
        var oData = {};
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "form");
      },
      onsave: function () {
        const oModel = this.getView().getModel("form");
        const d = oModel.getData();
        d.UserNameState = "None";
        d.PasswordState = "None";
        d.ConfirmPasswordState = "None";
        d.EmailState = "None";
        d.MobileState = "None";
        let hasError = false;
      },
    });
  }
);
