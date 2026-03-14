sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"],
  (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("ztablecrud.controller.View1", {
      onInit() {
        var oData = {
          employees: [
            { name: "Akhila", city: "Bengaluru" },
            { name: "John", city: "New York" },
          ],
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel);
      },
      onAdd: function () {
        var oModel = this.getView().getModel();
        var aEmployees = oModel.getProperty("/employees");
        aEmployees.push({ name: "", city: "" });
        oModel.setProperty("/employees", aEmployees);
      },
      onSelect: function (oEvent) {
        var oItem = oEvent.getParameter("listItem");
        var oContext = oItem.getBindingContext();
        var sPath = oContext.getPath();
        this.getView()
          .getModel()
          .setProperty(sPath + "/selected", true);
      },
      onDelete: function () {
        var oModel = this.getView().getModel();
        var aEmployees = oModel.getProperty("/employees");
        aEmployees.splice(0, 1); 
        oModel.setProperty("/employees", aEmployees);
      },
    });
  }
);
