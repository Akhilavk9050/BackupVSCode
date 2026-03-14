sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zconso.controller.View1", {
        onInit() {
        },
        onPress:function(){
            var oInput=this.getView().byId("Num");
            var vowles=0;
            var consonant=0;
            var i;
            var sValue=oInput.getValue();
            var sv = sValue.toLowerCase();
            console.log(sv);
            for(i=0;i<sv.length;i++){
                if(sv[i] !== " "){
                if(sv[i] ==='a' || sv[i] ==='e'||sv[i]  ==='i'||sv[i] ==='o'||sv[i] ==='u'){
                    vowles = vowles + 1;
                 }
                 else {
                    consonant = consonant + 1;
                 }
                }
            }
            console.log("Vowels:" +vowles);
            console.log("Consonant:" +consonant);
        }
    });
});