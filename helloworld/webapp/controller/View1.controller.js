sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
  ],
  (Controller, MessageToast, JSONModel) => {
    "use strict";

    return Controller.extend("helloworld.controller.View1", {
      onInit() {
        var oData = {
          ProductCollection: [
            {
              Name: "Akhila",
              SupplierName: "Pavan",
              ProductId: "1",
              Price: "22",
            },
            {
              Name: "IPhone",
              SupplierName: "IWatch",
              ProductId: "2",
              Price: "23",
            },
            {
              Name: "Laptop",
              SupplierName: "Dell",
              ProductId: "3",
              Price: "24",
            },
            {
              Name: "Phone",
              SupplierName: "Samsung",
              ProductId: "4",
              Price: "25",
            },
          ],
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "oModelData");
      },
    });
  }
);
