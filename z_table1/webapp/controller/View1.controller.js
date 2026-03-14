sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, ODataModel, MessageToast) {
    "use strict";

    return Controller.extend("ztable1.controller.View1", {
        onInit() {
            debugger;
            // Step 1: Create OData V2 Model
            var oData = {
                "TableData":[],
                "FormData":{}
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
                success: function (oData) {
                    oModelData.TableData = oData.results;
                    oModelData.FormData = oData.results[0];
                    oModel.updateBindings(true);
                //var oJSONModel = new JSONModel({ results: oData.results });
                //that.getView().setModel(oJSONModel, "products");
                    //MessageToast.show("Data loaded successfully!");
                },
                error: function (oError) {
                    var sText = JSON.parse(oError.responseText).error.message.value;
                    MessageToast.show(sText);
                }
            });
        },

        extraFunction: function () {
            this.oDataModel.read("/Products", {
                success: function (oData) {
                    // Step 3: Wrap in JSONModel for local use
                    var oJSONModel = new JSONModel(oData.results);
                    this.getView().setModel(oJSONModel, "ProductModel");
                    MessageToast.show("Data loaded successfully!");
                }.bind(this),

                error: function (oError) {
                    MessageToast.show("Error loading data.");
                    console.error(oError);
                }
            });
        }
    });
});