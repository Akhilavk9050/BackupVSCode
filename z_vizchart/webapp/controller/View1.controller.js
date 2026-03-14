sap.ui.define([
    "sap/ui/core/mvc/Controller",
      "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("zvizchart.controller.View1", {
        onInit() {
            var oData={
                vizData:[
                     { month: "January", sales: 200 },
                     { month: "February", sales: 300 },
                     { month: "March", sales: 250 },
                     { month: "April", sales: 400 },
                     { month: "May", sales: 320 },
                     { month: "June", sales: 450 }
                ]
            }
              var oModel = new JSONModel(oData);
              this.getView().setModel(oModel,"oModel");
        },
    });
});