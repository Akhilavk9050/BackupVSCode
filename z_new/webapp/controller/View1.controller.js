sap.ui.define([
    "sap/ui/core/mvc/Controller",
    'sap/m/MessageToast',
    "sap/ui/core/Item"
], (Controller,MessageToast,Item) => {
    "use strict";

    return Controller.extend("znew.controller.View1", {
        onInit() {
            var data={
                greeting:"Hello SAPUI5"
            }
            var oModel= new sap.ui.model.json.JSONModel("Data")
            this.getView().setModel(oModel,"oModelData")

        },
        OnPress:function(){
            var oModel=this.getView().getModel("oModelData");
            oModel.setProperty("/greeting","Welcome To SAPUI5")
        },
        onGreetingChange:function(oEvent){
            debugger;
            var oEve=oEvent.getSource().getSelectedKey();
            var oModel = this.getView().getModel("oModelData");
            oModel.setProperty("/greeting", oEve);







        }
    });
});