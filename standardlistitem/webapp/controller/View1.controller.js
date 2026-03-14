sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/core/Fragment",
  ],
  (Controller, JSONModel, Filter, FilterOperator, Fragment) => {
    "use strict";

    return Controller.extend("standardlistitem.controller.View1", {
      onInit() {
        var oData = {
          ProductCollection: [
            { Name: "Iphone", ProductId: "1", Product: "Mobile" },
            { Name: "Iphone New", ProductId: "2", Product: "Mobile" },
            { Name: "Dell", ProductId: "3", Product: "Laptop" },
            { Name: "IPad", ProductId: "4", Product: "IPad" },
            { Name: "TV", ProductId: "5", Product: "Samsung" },
            { Name: "Bluetooth", ProductId: "6", Product: "Boat" },
          ],
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "ModelData");
      },
      onPress: function (oEvent) {
        var oSelectedItem = oEvent
          .getSource()
          .getBindingContext("ModelData")
          .getObject();
        var oView = this.getView();

        // Create model for selected product
        var oDetailModel = new JSONModel({ selectedProduct: oSelectedItem });
        oView.setModel(oDetailModel);

        // Load dialog fragment
        if (!this.byId("myDialog")) {
          Fragment.load({
            id: oView.getId(),
            name: "standardlistitem.fragments.valuehelp",
            controller: this,
          }).then(function (oDialog) {
            oView.addDependent(oDialog);
            oDialog.open();
          });
        } else {
          this.byId("myDialog").open();
        }
      },

      onDialogClose: function () {
        this.byId("myDialog").close();
      },
      onDelete: function (oEvent) {
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();
        var oList = this.getView().byId("list");
        var aSelectedIem = oList.getSelectedItems();

        for (var i = 0; i <= aSelectedIem.length - 1; i++) {
          var oData = aSelectedIem[i].getBindingContext("ModelData").getObject();
          for (var k = 0; k <= oModelData.ProductCollection.length - 1; k++) {
            if (oData.ProductId === oModelData.ProductCollection[k].ProductId) {
              oModelData.ProductCollection.splice(k, 1);
              break;
            }
          }
        }
        oModel.updateBindings(true);
        oList.removeSelections();
      },
    });
  }
);
