sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("zproduct.controller.View1", {
        onInit() {
            var oData={
                newproduct:{name:"",
                    price:""}
            }
            var oModel=new JSONModel(oData)
            this.getView().setModel(oModel,"prodModel")
            this.setTableData()
        },
        setTableData:function(){
            var oModel=this.getView().getModel("prodModel");
            var oModelData=oModel.getData()
            var aArray=[
                {name:"Speaker",
                price:"2000"
                }
            ];
            oModelData.TableData=aArray;
            oModel.updateBindings(true)

        },
          onAddProduct:function(){
          debugger;
            var oModel=this.getView().getModel("prodModel")
            var oModelData=oModel.getData()
            var oNewProduct = { 
                name: oModelData.newproduct.name, 
                price: oModelData.newproduct.price 
            };
            oModelData.TableData.push(oNewProduct);
           //oModelData.newproduct = { name: "", price: "" }; 
            
            oModel.updateBindings(true)

        },
        // onUpdateProduct: function () {
        //     debugger;
        //     var oModel = this.getView().getModel("prodModel");
        //     var oModelData = oModel.getData();
        //     var i = oModelData.selectedIndex;
        //     oModelData.TableData[i] = {
        //             name: oModelData.newproduct.name,
        //             price: oModelData.newproduct.price
        //         };
        //         oModelData.newproduct = { name: "", price: "" };
        
        //         oModel.updateBindings(true);
    
            
        // },
        onSelectProduct:function(oEvent){
            debugger;
            var oModel = this.getView().getModel("prodModel");
            var oModelData = oModel.getData();
            var oContext = oEvent.getParameters().listItem.getBindingContext("prodModel");
            var oData = oContext.getObject();
            var iPath = oContext.getPath().split('/').pop();
            oModelData.newproduct = {
                name: oData.name,
                price: oData.price
            };
            oModelData.selectedIndex = parseInt(iPath);
          },
    
        
    });
});