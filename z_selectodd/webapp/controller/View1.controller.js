sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zselectodd.controller.View1", {
        onInit() {
        }
        onPress:function(){
            var i;
            var oInput=this.getView().byId("even")
            var iNumber=parseInt(oInput.getValue());
            for(i=1;i<=iNumber;i++ ){
            if (i % 2 !== 0) {
               // MessageToast.show(iNumber + " is Even");
                console.log(i)
            }else{
               // MessageToast.show()
            }
            
             }
    });
});