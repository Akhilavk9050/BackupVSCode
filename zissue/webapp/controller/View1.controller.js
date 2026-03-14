sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("com.issue.fiori.zissue.controller.View1", {
    onInit() {
      var oData = {
        employees: [
          { id: "101", name: "John Doe", city: "50000" },
          { id: "102", name: "Jane Smith", city: "60000" },
          { id: "103", name: "Sam Brown", city: "55000" },
        ],
      };
      var oModel = new sap.ui.model.json.JSONModel(oData);
      this.getView().setModel(oModel);
    },
    onAdd: function () {
      var oModel = this.getView().getModel();
      var oData = oModel.getData();
      var eid = this.getView().byId("idInput").getValue();
      var ename = this.getView().byId("nameInput").getValue();
      var ecity = this.getView().byId("cityInput").getValue();
      oData.employees.push({ id: eid, name: ename, city: ecity });
      oModel.setData(oData);
    },
  });
});
