sap.ui.define([],function () {
    "use strict";
    return{
        formatName:function(sName,sAge){
            if(sName){
                var iAge = parseInt(sAge)
                if(iAge > 25 && iAge < 30){
                    return sName.toUpperCase();
                }else{
                    return sName;
                }
            }
            else {
                return "" ;

            }
        },
        formatAgeGroup:function(iAge){
            if(iAge>=18){
                return "Adult";
            }
            else{
                return "Minor";
            }
        }
    };
})