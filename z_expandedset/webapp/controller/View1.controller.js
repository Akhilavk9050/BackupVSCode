sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/v2/ODataModel",
  ],
  (Controller, JSONModel, ODataModel) => {
    "use strict";

    return Controller.extend("zexpandedset.controller.View1", {
      onInit() {
        var oData = {
          TableData: [],
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "ModelData");
        var sURL = this.getOwnerComponent().getModel().sServiceUrl;
        this.oDataModel = new ODataModel(sURL);
        this.oDataModel.setUseBatch(false);
        this.getOrders();
      },
      getOrders: function () {
        var that = this;
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();
        let oFilter = [];
        var sEntityset = "/Orders";
        this.oDataModel.read(sEntityset, {
          urlParameters: {
            $expand: "Customer,Employee",
            $top: 10,
          },
          success: function (oData) {
            oModelData.TableData = oData.results;
            oModel.updateBindings(true);
          },
          error: function () {
            var sText = JSON.parse(oError.responseText).error.message.value;
            MessageToast.show(sText);
          },
        });
      },
    });
  }
);
