sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("zproductinventory.controller.View1", {
        onInit() {
            var oData={
                products:[
                
                ]}
                var oModel=new JSONModel(oData)
                this.getView().setModel(oModel,"oModelData")
        },
        onAddProduct:function(){
            var oModel=this.getView().getModel("oModelData")
            var oModelData=oModel.getData();
            var aProductName=this.getView().byId("inputProductName").getValue();
            var aQuantity=this.getView().byId("inputQuantity").getValue();
            var aPrice=this.getView().byId("inputPrice").getValue();
            oModelData.products.push({
                productName:aProductName,
                quantity:parseInt(aQuantity),
                price:parseFloat(aPrice)
                

            })
            oModel.updateBindings();
        },
        // onDeleteProduct:function(oEvent){
        //     debugger;
        //     var oModel=this.getView().getModel("oModelData")
        //     var oModelData=oModel.getData();
        //     var oItem=oEvent.getSource().getBindingContext("oModelData").getPath()
        //     var iIndex=parseInt(oItem.split('/').pop())
        //     oModelData.products.splice(iIndex,1);
        //     oModel.updateBindings();
        // }
        onDeleteProduct:function(oEvent){
            debugger;
            var oModel=this.getView().getModel("oModelData")
            var oModelData=oModel.getData();
            var oItem=oEvent.getSource().getBindingContext("oModelData").getPath()
            var iIndex=parseInt(oItem.split('/').pop())
            oModelData.products.splice(iIndex,1);
            oModel.updateBindings()

        },
        onSearchProducts:function(){
            
        }
    });
});