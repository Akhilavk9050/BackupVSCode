sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment"
    
], (Controller,JSONModel,Fragment) => {
    "use strict";

    return Controller.extend("zfragmentprac.controller.View1", {
        onInit() {
            var oData={
                products:[
                    { name: "Laptop", price: "₹60,000" },
                    { name: "Mobile", price: "₹25,000" },
                    { name: "Tablet", price: "₹30,000" }
                ]
             };
             var oModel=new JSONModel(oData) 
             this.getView().setModel(oModel,"ModelData")
        },
        onViewDetails: function (oEvent) {
            debugger;
            var oItem = oEvent.getSource().getParent(); // get the row
            var oContext = oItem.getBindingContext("ModelData"); // get its data
            var oProduct = oContext.getObject(); // get object (name, price)
          
            if (!this.byId("productDialog")) {  // if dialog not created
              Fragment.load({
                id: this.getView().getId(),
                name: "zfragmentprac.view.Product", // your fragment file
                controller: this
              }).then(function (oDialog) {
                this.getView().addDependent(oDialog); // attach dialog to view
                oDialog.open(); // open dialog
          
                Fragment.byId(this.getView().getId(), "productName").setText(oProduct.name);
                Fragment.byId(this.getView().getId(), "productPrice").setText(oProduct.price);
              }.bind(this));
            } else {
              this.byId("productDialog").open();
            }
          },
          
    onDialogClose: function () {
        this.byId("productDialog").close();
      }
    });
});