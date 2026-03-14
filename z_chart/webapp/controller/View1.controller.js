sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
   "use strict";

    return Controller.extend("zchart.controller.View1", {
        onInit() {
              var oData = {
        salesData: [
          { month: "January", sales: 200 },
          { month: "February", sales: 300 },
          { month: "March", sales: 250 },
          { month: "April", sales: 400 },
          { month: "May", sales: 320 },
          { month: "June", sales: 200 },
          { month: "July", sales: 300 },
          { month: "August", sales: 250 },
          { month: "September", sales: 400 },
          { month: "October", sales: 320 },
          { month: "November", sales: 400 },
          { month: "December", sales: 320 }
        ]
      };

      // Create and set chart model
      var oChartModel = new JSONModel(oData);
      this.getView().setModel(oChartModel, "chartModel");
        }
    });
});