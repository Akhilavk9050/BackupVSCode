sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("zgptcrud.controller.View1", {
    onInit() {
      var oModel = new sap.ui.model.json.JSONModel({
        employees: [
          { name: "Ravi", role: "Dev" },
          { name: "Anu", role: "Tester" },
        ],
      });
      this.getView().setModel(oModel);
    },
    onSelect: function (oEvent) {
      var oData = oEvent
        .getParameter("listItem")
        .getBindingContext()
        .getObject();
      this.getView().getModel().setProperty("/selected", oData);
    },
    onAdd: function () {
      var oModel = this.getView().getModel();
      var aData = oModel.getProperty("/employees");
      aData.push({ name: "New Employee", role: "Role" });
      oModel.setProperty("/employees", aData);
    },
    onDelete: function () {
      var oModel = this.getView().getModel();
      var aEmp = oModel.getProperty("/employees");
      var oSel = oModel.getProperty("/selected");

      var iIndex = aEmp.indexOf(oSel);
      if (iIndex > -1) {
        aEmp.splice(iIndex, 1);
        oModel.setProperty("/employees", aEmp);
        oModel.setProperty("/selected", {});
      }
    },
  });
});
