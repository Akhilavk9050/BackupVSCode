sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
  ],
  (Controller, JSONModel, MessageToast, MessageBox) => {
    "use strict";

    return Controller.extend("zlayouthv.controller.View1", {
      onInit() {
        var oData = {
          Name: "",
          Email: "",
          Mobile: "",
          Department: "",
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "form");
      },
      onSave: function () {
        var d = this.getView().getModel("form").getData();

        // if (!d.Name || d.Name.trim() === "") {
        //   MessageBox.error("Name is required");
        //   return;
        // }
        // if (!d.Email || !d.Email.includes("@")) {
        //     MessageBox.error("Email is required")
        // }
        if (!d.Name || d.Name.trim() === "") {
          console.log("!d.Name:", !d.Name);
          console.log("trim check:", d.Name.trim() === "");
          MessageBox.error("Name is required");
          return;
        }
      },
    });
  }
);
