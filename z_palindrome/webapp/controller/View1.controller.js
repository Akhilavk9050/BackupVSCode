sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zpalindrome.controller.View1", {
        onInit() {
        },
    OnPress:function(){
        var oInput=this.getView().byId("Sentence")
        var Iinput=oInput.getValue();
        var reversedText="";
        for (var i = Iinput.length - 1; i >= 0; --i) {
            reversedText += Iinput[i];  // Append each character in reverse order
        }
        
        console.log(reversedText); 


    }

    });
});