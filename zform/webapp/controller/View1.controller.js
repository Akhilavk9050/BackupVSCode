sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/odata/v2/ODataModel",
    "../model/models",
    "sap/ui/core/Fragment"
], (Controller, ODataModel, Model, Fragment) => {


    return Controller.extend("com.sap.fiori.ztable.controller.View1", {
        onInit() {
            // var oModel = new ODataModel("https://services.odata.org/V2/Northwind/Northwind.svc/");
            // this.setModel(oModel);
            var oData = Model.getJSONData();
            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel, "oModelData");
            this.onSearch();

        },

        onValueHelpRequest: function () {
            // Open the value help dialog
            if (!this._oValueHelpDialog) {
                this._oValueHelpDialog = sap.ui.xmlfragment(
                    "com.sap.fiori.ztable.fragments.Employee",
                    this
                );
                this.getView().addDependent(this._oValueHelpDialog);
            }
            this._oValueHelpDialog.open();
        },
        onSearch: function () {
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            var data = [
                {
                    "Name": "10 Portable DVD player",
                    "Category": "HT-2001",
                    "Quantity Per Unit": "0.84 KG",
                    "UnitPrice": "449.99"
                },
                {
                    "Name": "10 Portable DVD player",
                    "Category": "HT-2001",
                    "Quantity Per Unit": "0.84 KG",
                    "UnitPrice": "449.99"
                },
                {
                    "Name": "10 Portable DVD player",
                    "Category": "HT-2001",
                    "Quantity Per Unit": "0.84 KG",
                    "UnitPrice": "449.99"
                },
                {
                    "Name": "10 Portable DVD player",
                    "Category": "HT-2001",
                    "Quantity Per Unit": "0.84 KG",
                    "UnitPrice": "449.99"
                }]
            oModelData.product1 = data;
            oModel.updateBindings(true);
        },
        onValueHelpDialogClose: function (oEvent) {
            debugger;
            var oItem = oEvent.mParameters.selectedItem.getBindingContext("oModelData").getObject();
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData()
            oModelData.FormData.FirstName = oItem.Name;
            oModel.updateBindings(true);
        }

    });
});