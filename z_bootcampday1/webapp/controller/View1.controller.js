sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("zbootcampday1.controller.View1", {
    onInit() {
      var oModel = new sap.ui.model.json.JSONModel({
        profile:{
            name:"",
            city:""
        },
        skills:["Java","UI5","SAPUI5","HTML","CSS"]
      });
      this.getView().setModel(oModel);
    },
  });
});
