sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast",
], (Controller, Filter, FilterOperator, MessageToast) => {
    "use strict";

    return Controller.extend("com.sap.fiori.zsplit.controller.View1", {
        onInit() {
            var oData = {};
            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel, "oModelData");
            this.setMasterData()
            this.FormData()
        },
        setMasterData: function () {
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            var aarray = [
                {
                    "Name": "Matheew",
                    "number": "1234",
                    "CurrencyCode": "INR",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Max",
                    "number": "123458",
                    "CurrencyCode": "Yen",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Mark",
                    "number": "1234333",
                    "CurrencyCode": "Dollars",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Chandru",
                    "number": "1232224",
                    "CurrencyCode": "INR",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Abhay",
                    "number": "123224",
                    "CurrencyCode": "INR",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Rock",
                    "number": "12345667",
                    "CurrencyCode": "Dhirams",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Maize",
                    "number": "12777834",
                    "CurrencyCode": "INR",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "dhruv",
                    "number": "1234999",
                    "CurrencyCode": "Dollars",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Matheew",
                    "number": "1234",
                    "CurrencyCode": "INR",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Matt",
                    "number": "12347",
                    "CurrencyCode": "INR",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Divya",
                    "number": "123664",
                    "CurrencyCode": "Yen",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Dickenson",
                    "number": "1234",
                    "CurrencyCode": "dhirams",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Robert",
                    "number": "12347",
                    "CurrencyCode": "Dollar",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                },
                {
                    "Name": "Donald",
                    "number": "12349",
                    "CurrencyCode": "EURO",
                    "WeightMeasure": "50",
                    "WeightUnit": "Kgs",
                    "Width": "12",
                    "Depth": "21",
                    "Height": "23",
                    "DimUnit": "cms"

                }];
            oModelData.ProductCollection = aarray;
            oModel.updateBindings(true)
        },
        onSearch: function (oEvent) {
            debugger;
            var sQuery = oEvent.getParameters("newValue").newValue;
            var oFilter = new Filter({
                filters: [
                    new Filter("Name", FilterOperator.Contains, sQuery),
                    new Filter("number", FilterOperator.Contains, sQuery)
                ]
            });
            var oList = this.getView().byId("Masterlist");
            var oBinding = oList.getBinding("items");
            oBinding.filter([oFilter]);

        },
        FormData: function () {
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            var obj = {
                "SupplierName": "David",
                "Street": "22nd street",
                "HouseNumber": "22A",
                "ZIPCode": "A123",
                "City": "Bengaluru",
                "Country": "India",
            }
            oModelData.NewEmpinfo = obj;
            oModel.updateBindings(true)
        },



        onAcceptPress: function () {
            MessageToast.show("Accepted")
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            var obj = {
                "SupplierName": "",
                "Street": "",
                "HouseNumber": "",
                "ZIPCode": "",
                "City": "",
                "Country": "",
            }
            oModelData.NewEmpinfo = obj;
            oModel.updateBindings(true);
        },

        onListItemPress: function (oEvent) {
            debugger;
            var oData = oEvent.getSource().getBindingContext("oModelData").getObject();
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            oModelData.NewDatainfo = oData;
            oModel.updateBindings(true);

        },

    });
});