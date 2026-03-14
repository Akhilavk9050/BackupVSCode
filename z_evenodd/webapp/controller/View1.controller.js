sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("zevenodd.controller.View1", {
        onInit() {
            var Odata={}
            var oModel=new sap.ui.model.json.JSONModel("Odata");
            this.getView().setModel(oModel,"oModelData")
        },

            
        



        onCheckEvenOdd: function () {
            // Get input value
            var oInput = this.getView().byId("numberinput");
            var iNumber = parseInt(oInput.getValue(), 10);

            // Check if number is even or odd
           
                if (iNumber % 2 === 0) {
                    MessageToast.show(iNumber + " is Even");
                } else {
                    MessageToast.show(iNumber + " is Odd");
                }
             
        }
    });
});