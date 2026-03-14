sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zfactorial.controller.View1", {
        onInit() {
        },
        onCalculateFactorial:function(){
            var oInput=this.getView().byId("factorialInput");
            var iNumber=parseInt(oInput.getValue(),10);
            var iFactorial=1;
            for(var i=1; i<=iNumber;i++){
                iFactorial*=i;

            }
            var oResultText=this.getView().byId("resultText");
            oResultText.setText("Factorial:"+iFactorial)

        }
    
    });
});