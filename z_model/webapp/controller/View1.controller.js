sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("zmodel.controller.View1", {
        onInit() {
            var oData={
                products:[
                    {id:1,name:"laptop",price:55000},
                    {id:2,name:"laptop",price:55000},
                ],
                newproduct:{
                    name:"",
                    price:""
                }
            };
            var oModel=new JSONModel(oData)
            this.getView().setModel(oModel , "oModel")
        },
        onAdd:function(){
            debugger;
            var oModel=this.getView().getModel("oModel");
            var oData=oModel.getData()
            var oNew=oData.newproduct;
            var newID=oData.products.length +1;
            oData.products.push({
                id:newID,
                name:oNew.name,
                price:Number(oNew.price)
            });
             oData.newproduct.name = "";
             oData.newproduct.price = "";
             oModel.refresh();
        },
        onDelete:function(oEvent){
            debugger;
            var oModel=this.getView().getModel("oModel")
            var oData=oModel.getData()
             var oDeletedItem = oEvent.getParameter("listItem");
             var sPath = oDeletedItem.getBindingContext("oModel").getPath();
             var iIndex = parseInt(sPath.split("/")); 
              oData.products.splice(iIndex, 1);
              oModel.refresh();
        }
    });
});