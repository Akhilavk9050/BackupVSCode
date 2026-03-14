sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("zsapproject.controller.View1", {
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
        },
        onFilterGoPress: function () {
    var oView = this.getView(); // Get current view
    var aFilters = []; // Store all filters

    // Get user input values from UI
    var sName = oView.byId("idName").getValue(); // Text input
    var sCategory = oView.byId("idCategory").getSelectedKey(); // ComboBox
    var aSuppliers = oView.byId("idSupplier").getSelectedKeys(); // MultiComboBox

    // Filter by Product Name (contains)
    if (sName) {
        aFilters.push(new sap.ui.model.Filter("Name", sap.ui.model.FilterOperator.Contains, sName));
    }

    // Filter by Category (exact match)
    if (sCategory) {
        aFilters.push(new sap.ui.model.Filter("Category", sap.ui.model.FilterOperator.EQ, sCategory));
    }

    // Filter by multiple Suppliers (OR condition)
    if (aSuppliers.length > 0) {
        var oSupplierFilters = aSuppliers.map(function (supplier) {
            return new sap.ui.model.Filter("SupplierName", sap.ui.model.FilterOperator.EQ, supplier);
        });

        // Add all supplier filters using OR logic
        aFilters.push(new sap.ui.model.Filter({
            filters: oSupplierFilters,
            and: false
        }));
    }

    // Now apply all filters to the table items
    var oTable = oView.byId("idTable");
    var oBinding = oTable.getBinding("items");
    oBinding.filter(aFilters); // Apply the filters
}

        
        
    });
});