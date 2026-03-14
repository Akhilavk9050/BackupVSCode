sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"],
  (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("zgpt1.controller.View1", {
      onInit() {
     var oModel= new sap.ui.model.json.JSONModel({
         names: ["Akhila", "John", "Jane"]
     });
     this.getView().setModel(oModel);
      },
      onChangeName: function () {
  this.getView().getModel().setProperty("/names/1", "Changed");
}

    });
  }
);
