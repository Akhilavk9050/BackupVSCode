sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("zsapproject1.controller.View1", {
        onInit() {
              var oData = {
        ProductData: [
          { Name: "Laptop", Category: "Electronics", SupplierName: "TechCorp" },
          { Name: "Mobile", Category: "Electronics", SupplierName: "SmartWare" },
          { Name: "Shampoo", Category: "Cosmetics", SupplierName: "BeautyPlus" },
          { Name: "Watch", Category: "Accessories", SupplierName: "TimeWorld" },
          { Name: "Tablet", Category: "Electronics", SupplierName: "TechCorp" }
        ],
        ProductNames: [
          { key: "Laptop", name: "Laptop" },
          { key: "Mobile", name: "Mobile" },
          { key: "Shampoo", name: "Shampoo" },
          { key: "Watch", name: "Watch" },
          { key: "Tablet", name: "Tablet" }
        ],
        ProductCategories: [
          { key: "Electronics", name: "Electronics" },
          { key: "Cosmetics", name: "Cosmetics" },
          { key: "Accessories", name: "Accessories" }
        ],
        ProductSuppliers: [
          { key: "TechCorp", name: "TechCorp" },
          { key: "SmartWare", name: "SmartWare" },
          { key: "BeautyPlus", name: "BeautyPlus" },
          { key: "TimeWorld", name: "TimeWorld" }
        ]
      };

      var oModel = new JSONModel(oData);
      this.getView().setModel(oModel);

      // Chart data
      var chartModel = new JSONModel({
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
      });

      this.getView().setModel(chartModel, "chartModel");

      // View model for table binding
      var viewModel = new JSONModel({
        filteredData: oData.ProductData
      });
      this.getView().setModel(viewModel, "viewModel");
   
        }
    });
});