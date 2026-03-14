sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("ztasklist.controller.View1", {
    onInit() {
      var oModel = new sap.ui.model.json.JSONModel({
        students: [
          { name: "Ravi", age: 20 },
          { name: "Anu", age: 22 },
          { name: "Kiran", age: 21 },
        ],
      });
      this.getView().setModel(oModel);
    },
    onSelectionChange: function (oEvent) {
      var oItem = oEvent.getParameter("listItem");
      var octx = oItem.getBindingContext();
      var oData = octx.getObject();
      this.getView().getModel().setProperty("/selectedStudent", oData);
    },
  });
});
