sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zmulti.controller.View1", {
        onInit() {
        },
        NumRes:function(){
            var res;
            var oInput1=this.getView().byId("num1")
            var oInput2=this.getView().byId("num2")
            var oNum1=parseInt(oInput1.getValue())
            var oNum2=parseInt(oInput2.getValue())
           console.log( res=oNum1*oNum2);

            


        }
    });
});