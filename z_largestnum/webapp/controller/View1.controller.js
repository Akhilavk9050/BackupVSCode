sap.ui.define([
    "sap/ui/core/mvc/Controller",
    'sap/m/MessageToast'
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("zlargestnum.controller.View1", {
        onInit() {
        },
        RESULT:function(){
            var largest;
            var num1=this.getView().byId("1")
            var num2=this.getView().byId("2")
            var num3=this.getView().byId("3")
            var inum1=parseInt(num1.getValue(),10);
            var inum2=parseInt(num2.getValue(),10);
            var inum3=parseInt(num3.getValue(),10);
            if (inum1 >= inum2 && inum1 >= inum3) {
                largest = inum1;
            } else if (inum2 >= inum1 && inum2 >= inum3) {
                largest = inum2;
            } else {
                largest = inum3;
            }
            MessageToast.show(largest)


        }
    });
});