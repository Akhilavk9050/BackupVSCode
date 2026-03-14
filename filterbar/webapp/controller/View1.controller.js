sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("filterbar.controller.View1", {
        onInit() {
             var oData = {
        aSalesData: [
          { Name: "Laptop", Category: "Electronics", SupplierName: "TechCorp", Sales: 400 },
          { Name: "Headphones", Category: "Electronics", SupplierName: "SmartWare", Sales: 250 },
          { Name: "Lipstick", Category: "Cosmetics", SupplierName: "BeautyPlus", Sales: 180 },
          { Name: "Notebook", Category: "Stationery", SupplierName: "TimeWorld", Sales: 300 }
        ]
      };

      var oModel = new JSONModel(oData);
      this.getView().setModel(oModel, "oModel");
    },
    });
}); 