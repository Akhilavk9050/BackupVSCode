sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("zcrudgptprac.controller.View1", {
    onInit() {
      var oData = {
        employees: [
          { name: "John Doe", city: "New York" },
          { name: "Jane Smith", city: "Los Angeles" },
          { name: "Sam Brown", city: "Chicago" },
        ],
      };
      var oModel = new sap.ui.model.json.JSONModel();
      oModel.setData(oData);
      this.getView().setModel(oModel);
    },
    onAdd: function () {
      var oModel = this.getView().getModel();
      var sName = this.byId("nameInput").getValue();
      var sCity = this.byId("cityInput").getValue();
      var aEmployees = oModel.getProperty("/employees");
      aEmployees.push({ name: sName, city: sCity });
      oModel.refresh();
    },
  });
});
