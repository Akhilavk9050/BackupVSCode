sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"],
  (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("zbrowseorder.controller.View1", {
      onInit() {
        var oData = {
          orders: [
            {
              OrderID: "Order 7991",
              CustomerName: "Berglunds snabbköp",
              ShippedDate: "21 Nov 2016",
              DeliveryDate: "21/11/16",
              Price: "4,10,418.22 EUR",
              Address: {
                Name: "ShipEx",
                Street: "5th Avenue 610",
                City: "New York",
                Zip: "10020",
                Region: "New Jersey",
                Country: "United States of America",
              },
            },
            {
              OrderID: "Order 7918",
              CustomerName: "Tortuga Restaurante",
              ShippedDate: "26 Sept 2016",
              DeliveryDate: "18/09/16",
              Price: "1,25,300.00 EUR",
            },
          ],
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "ModelData");
      },
    });
  }
);
