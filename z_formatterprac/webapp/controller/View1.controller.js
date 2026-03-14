sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "zformatterprac/model/Formatter"
], (Controller,JSONModel,formatter) => {
    "use strict";

    return Controller.extend("zformatterprac.controller.View1", {
        formatter: formatter,
        onInit() {
            var oData={
                Products:[
                    { ProductName:"Laptop",Stock:70
                    },
                    { ProductName:"HeadPhones",Stock:35
                    },
                    { ProductName:"SmartPhone",Stock:5
                    }
                ]};
                var oModel=new JSONModel(oData)
                this.getView().setModel(oModel,"ModelData")
        }
    });
});