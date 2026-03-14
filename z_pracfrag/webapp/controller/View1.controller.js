sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/core/Fragment"
], (Controller,Fragment) => {
    "use strict";

    return Controller.extend("zpracfrag.controller.View1", {
        onInit() {
        },
        onOpenDialog: function () {
            var oView = this.getView();
      
            if (!this.byId("addProductDialog")) {
              Fragment.load({
                id: oView.getId(),
                name: "zpracfrag.view.AddProduct",
                controller: this
              }).then(function (oDialog) {
                oView.addDependent(oDialog);
                oDialog.open();
              }.bind(this));
            } else {
              this.byId("addProductDialog").open();
            }
          },
      
          onCloseDialog: function () {
            this.byId("addProductDialog").close();
          },
        //   onSaveProduct:function(){
        //     var oDialog=this.byId("addProductDialog")
        //     var sName=oDialog.byId("inputProductName").getValue()
        //     var sPrice=oDialog.byId("inputProductPrice").getValue()
        //     console.log("Product Name:",sName)
        //     console.log("Price:",sPrice)
        //     oDialog.close();
        //   }
        onSaveProduct: function () {
            var oView = this.getView();
            var sFragmentId = oView.getId();
            var sName = sap.ui.core.Fragment.byId(sFragmentId, "inputProductName").getValue();
            var sPrice = sap.ui.core.Fragment.byId(sFragmentId, "inputProductPrice").getValue();
            console.log("Product Name:", sName);
            console.log("Price:", sPrice);
            this.byId("addProductDialog").close();
          }
    });
});