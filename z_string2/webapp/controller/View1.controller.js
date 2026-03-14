sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("zstring2.controller.View1", {
        onInit() {
        },
        onReverse:function(){
            debugger;
            var oInput=this.getView().byId("txtInput")
            var text=oInput.getValue().trim()
            if(!text){
                MessageToast.show("Please enter some text!")
                return
            }
            var reversedText=this.reverseString(text);
            this.getView().byId("txtOutput").setText("Reversed:" +reversedText);
            
        },
        reverseString:function(str){
            var reversed="";
            for(var i=str.length-1;i>=0;i--){
                reversed+=str[i]
            }
            return reversed



        }
    });
});