sap.ui.define([],function(stock){
    "use strict";
    return{
        getValueState:function(stock){
            if(stock>50){
                return "Success";
            }
            else if(stock>10){
                return "Warning";
            }
            else{
                return "Error";
            }
        },
        getStockText:function(){
            if(stock===0){
                return "out of stock";
            }
            else
            {
                return stock + "Available"
            }
        } 
    };

})