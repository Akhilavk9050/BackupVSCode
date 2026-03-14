sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/core/Fragment"
], (Controller,Fragment) => {
    "use strict";

    return Controller.extend("zfragment.controller.View1", {
        onInit() {
        },
        onOpenDialog: function () {
            var oView = this.getView();
      
            if (!this.byId("simpleDialog")) {
              Fragment.load({
                id: oView.getId(),
                name: "zfragment.view.fragment",
                controller: this
              }).then(function (oDialog) {
                oView.addDependent(oDialog);
                oDialog.open();
              }.bind(this));
            } else {
              this.byId("simpleDialog").open();
            }
          },
      
          onCloseDialog: function () {
            this.byId("simpleDialog").close();
          }
    });
});