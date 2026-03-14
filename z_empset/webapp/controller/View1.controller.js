sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"],
  (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.sap.empset.zempset.controller.View1", {
      onInit() {
        var oData = {
          employees: [
            { id: "1", name: "John Doe", role: "Developer", salary: "5000" },
            { id: "2", name: "Jane Smith", role: "Designer", salary: "4500" },
            { id: "3", name: "Michael Brown", role: "Manager", salary: "6000" },
            { id: "4", name: "Emily Davis", role: "Tester", salary: "4000" },
          ],
          selectedEmployee: {},
        };

        var oModel = new JSONModel(oData);

        this.getView().setModel(oModel);
      },
      onSelect:function (oEvent) {
        debugger;
      var oSelection = oEvent.getSource().getBindingContext().getObject();
      this.getView().getModel().setProperty("/selectedEmployee", oSelection);
      },
      onDeleteEmployee:function(oEvent){
        debugger;

      }
    });
  },
);
