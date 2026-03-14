sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zstring1.controller.View1", {
        onInit() {
        },
        onPress:function(){
            var stext=this.getView().byId("text").getValue()
            var stext1=this.getView().byId("text1").getValue(" ")
            var stext2=this.getView().byId("text2").getValue()
            var result1=stext.equals(stext1);
            var result2=stext.equals(stext2);
            console.log(result1);
            console.log(result2)

            
             }
        


            });
});