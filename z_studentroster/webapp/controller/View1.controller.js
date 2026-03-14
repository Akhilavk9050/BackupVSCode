sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller , JSONModel) => {
    "use strict";

    return Controller.extend("zstudentroster.controller.View1", {
        onInit() {
           var oData={
        profile:{
            name:"Akhila",
            City:"Bengaluru"
        }
           };
           var oModel=new JSONModel(oData);
           this.getView().setModel(oModel);

        }
    });
});