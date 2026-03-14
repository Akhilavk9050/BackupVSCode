sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast"],
  (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("zupdate.controller.View1", {
      onInit() {
        var oData = {
          employees: [
            { name: "Akhila", city: "Bengaluru" },
            { name: "Pavan", city: "Hyderabad" },
          ],
        };
        var oModel = new sap.ui.model.json.JSONModel(oData);
        this.getView().setModel(oModel);
      },
      onSelect: function (oEvent) {
        var oItem = oEvent.getParameter("listItem");
        this.oSelectedObject = oItem.getBindingContext().getObject();
        this.byId("nameInput").setValue(this.oSelectedObject.name);
        this.byId("cityInput").setValue(this.oSelectedObject.city);
      },
      onUpdate: function () {
        if (!this.oSelectedObject) {
          MessageToast.show("Please select a row first");
          return;
        }
        this.oSelectedObject.name = this.byId("nameInput").getValue();
        this.oSelectedObject.city = this.byId("cityInput").getValue();
        this.getView().getModel().refresh();
      },
    });
  }
);
