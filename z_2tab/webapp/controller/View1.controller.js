sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("z2tab.controller.View1", {
        onInit() {
        },
        OnPress:function(){
            var oInput=this.getView().byId("NumberInput");
            var iNumber=parseInt(oInput.getValue())
            var i ;
            var res;
            for(i=1 ;i<=10; i++){
                console.log(res=i*iNumber);
             }
             


        }
    });
});