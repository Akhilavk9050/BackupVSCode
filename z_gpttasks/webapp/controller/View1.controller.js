sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("zgpttasks.controller.View1", {
    onInit() {
      var oModel = new sap.ui.model.json.JSONModel({
        name: "John Doe",
      });
      this.getView().setModel(oModel);
    },
    onChange() {
      var oModel = this.getView().getModel();
      oModel.setProperty("/name", "Jane Smith");
    },
  });
});
