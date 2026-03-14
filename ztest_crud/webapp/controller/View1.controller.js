sap.ui.define([
    "sap/ui/core/mvc/Controller",
      "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], (Controller, MessageToast, JSONModel) => {
    "use strict";

    return Controller.extend("com.sap.fiori.ztestcrud.controller.View1", {
        onInit() {
        },

        onAdd: function () {
            var oModel = this.getView().getModel("empModel");
            var aEmployees = oModel.getProperty("/Employees");//oModel.getData().Employees

            var newEmployee = {
                id: aEmployees.length + 1,
                name: "Akhila",
                age: 34,
                department: "IT"
            };

            aEmployees.push(newEmployee);
            oModel.setProperty("/Employees", aEmployees);

            MessageToast.show("New employee added!");
        },

        onEdit: function (oEvent) {
            var oModel = this.getView().getModel("empModel");
            var oInput = oEvent.getSource();  // Get the Input field
            var sPath = oInput.getBindingContext("empModel").getPath(); // Get binding path
        
            var sNewValue = oInput.getValue(); // Get updated value
        
            // Determine which field is being edited
            var sProperty = oInput.getBinding("value").getPath();
        
            // Update the model dynamically
            oModel.setProperty(sPath + "/" + sProperty, sNewValue);
        
            MessageToast.show("Changes saved!");
        },

        onDelete: function (oEvent) {
            var oModel = this.getView().getModel("empModel");
            var aEmployees = oModel.getProperty("/Employees");
                var iIndex = oEvent.getSource().getBindingContext("empModel").getPath().split('/').pop();
                iIndex = parseInt(iIndex);
                aEmployees.splice(iIndex, 1);//delete the item from array list
                oModel.setProperty("/Employees", aEmployees);
                MessageToast.show("Employee deleted!");
        }
    });
});