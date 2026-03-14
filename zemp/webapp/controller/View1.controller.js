sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("zemp.controller.View1", {
        onInit() {
            var oData={
                 newEmployee:{Name:"",
                Department:""}
            }
            var oModel=new JSONModel(oData);
            this.getView().setModel(oModel,"empModel")
            this.setTabledata()
        },
        setTabledata:function(){
            var oModel=this.getView().getModel("empModel");
            var oModelData=oModel.getData()
            var aArray=[
                {Name:"Agam",
                 Department:"IT"},
                {Name:"Adam",
                Department:"Finance"}];
                oModelData.TableData=aArray;
                oModel.updateBindings(true);
        },
        onAddEmployee: function() {
            var oModel = this.getView().getModel("empModel");
            var oModelData = oModel.getData();
        
            // ✅ Create a new object to break reference link
            var oNewEmployee = { 
                Name: oModelData.newEmployee.Name, 
                Department: oModelData.newEmployee.Department 
            };
        
            // ✅ Push a NEW object (not the reference)
            oModelData.TableData.push(oNewEmployee);
        
            // ✅ Reset input fields
            oModelData.newEmployee = { Name: "", Department: "" };
        
            // ✅ Update bindings to refresh the UI
            oModel.updateBindings(true);
        }
        
    });
});