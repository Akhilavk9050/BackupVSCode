sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/v2/ODataModel",
  ],
  (Controller, JSONModel, ODataModel) => {
    "use strict";

    return Controller.extend("zlayoutlib.controller.View1", {
      onInit() {
        var oData = {
          TableData: [],
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "ModelData");
        var sURL = this.getOwnerComponent().getModel().sServiceUrl;
        this.oDataModel = new ODataModel(sURL);
        this.oDataModel.setUseBatch(false);
        this.getProducts();
      },
      getProducts: function () {
        var that = this;
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();
        let oFilter = [];
        var sEntityset = "/Products";
        this.oDataModel.read(sEntityset, {
          urlParameters: {
            $select: "ProductName,UnitPrice",
            $orderby: "UnitPrice desc",
            $top: 10,
            $filter: "UnitPrice gt 20",
          },
          success: function (oData) {
            // oModelData.FormData = oData.results[0];
            // oModelData.FormData.City = "Paris";
            oModelData.TableData = oData.results;
            oModel.updateBindings(true);
            //var oJSONModel = new JSONModel({ results: oData.results });
            //that.getView().setModel(oJSONModel, "products");
            //MessageToast.show("Data loaded successfully!");
          },
          error: function (oError) {
            var sText = JSON.parse(oError.responseText).error.message.value;
            MessageToast.show(sText);
          },
        });
      },
    });
  }
);
