sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller,Filter,FilterOperator) => {
    

    return Controller.extend("com.sap.fiori.zbasic.controller.View1", {
        onInit() {
            var oData={};
            var oModel=new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel,"oModelData");
            this.setProduct();
        },

        onPressLiveChange:function(a){
            debugger;
            var sText=a.getSource().getValue();
            alert(sText);

        },
        OnPressSelect:function(oEvent){
            debugger;
            var sel=oEvent.getSource().getSelectedKey();
            alert(sel);
        },
        setProduct:function(){
            var oModel=this.getView().getModel("oModelData");
            var oModelData=oModel.getData();
            var aArray=    [ 
                   
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":"0.84 KG",
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"


                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79 ,
                    "Price":449.99 

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                },
                {
                    "Name":"10 Portable DVD player",
                    "ProductId":"HT-2001",
                    "SupplierName":"Titanium",
                    "Width":"24",
                    "Depth":"19.5",
                    "Height":"29",
                    "DimUnit":"cm",
                    "Weight":0.79,
                    "Price":"449.99"

                }]
                oModelData.product1=aArray;
                oModel.updateBindings(true)
             },
             
            onPressEve:function(oEvent){
                debugger;
                var Selectedobj=oEvent.getSource().getBindingContext("oModelData").getObject();
                var oModel=this.getView().getModel("oModelData");
                var oModelData=oModel.getData()
                oModelData.formData=Selectedobj;
                oModel.updateBindings(true);
            }
        
            
    });
});