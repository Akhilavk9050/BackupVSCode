sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("zhello.controller.View1", {
        onInit() {

        },
        onPress:function(){
        
           var oInput = this.getView().byId("Num1");
          var oInput1 = this.getView().byId("Num2");
           var iNumber = parseInt(oInput.getValue(), 10);

           var iNumber1 = parseInt(oInput1.getValue(), 10);
           var c=iNumber+iNumber1;
           MessageToast.show(c);

        }
    });
});