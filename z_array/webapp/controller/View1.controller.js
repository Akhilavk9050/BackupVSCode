sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("zarray.controller.View1", {
        onInit() {
            var aEmployees=[
                {name:"Jhon Doe"},
                {
                name:"Jane Smith"
                },
                {
                    name:"Micheal Brown"
                }
            ];
            var oModel=new JSONModel({employees:aEmployees});
            this.getView().setModel(oModel,"empModel");
        },
        onAddEmployee:function(){
            var oInput=this.getView().byId("inputName");
            var sNewName=oInput.getValue();
            if(sNewName==""){
                MessageToast.show("Please enter the name!");
                return;
            }
            var oModel=this.getView().getModel("empModel");
            var aEmployees=oModel.getProperty("/employees");
            aEmployees.push({name:sNewName});
            oModel.setProperty("/employees",aEmployees);
            oInput.setValue("");



        }


















    });
});