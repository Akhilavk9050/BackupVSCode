sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
     "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("zshoppingcart.controller.View1", {
        onInit() {
        var oData={
            Employees:[
                {ID:"1",FirstName:"John",LastName:"Doe"},
                {ID:"2",FirstName:"kira",LastName:"Knowledge"},
                {ID:"3",FirstName:"Roger",LastName:"Rabbit"}
            ]
        }
        var oModel=new JSONModel(oData)
        this.getView().setModel(oModel,"empModel")
 },
 AddEmployee:function(){
     var oModel=this.getView().getModel("empModel");
    var oData= oModel.getData();
     oData.Employees.push({ID:"4",FirstName:"Abhinav",LastName:"Kulkarni"})
     oModel.updateBindings(true);
     MessageToast.show("Employee Added!")
 },
 RefreshEmployees:function(){
    var oModel = this.getView().getModel("empModel"); // Get the OData model
    oModel.refresh(true);

 },
 DeleteEmployee:function(){
    debugger;
    var oModel=this.getView().getModel("empModel");
    var oData=oModel.getData();
    var sPath=this.getView().byId("List").getSelectedItem().getBindingContext("empModel").getPath();
    var iIndex=parseInt(sPath.split("/").pop());
    oData.Employees.splice(iIndex,1);
    oModel.refresh();
},
//EditEmployee: function() {
    //var oList = this.getView().byId("List");
    //var oSelectedItem = oList.getSelectedItem();

   // if (oSelectedItem) {
       // var oItem = oSelectedItem.getBindingContext("empModel").getObject();
       // oItem.FirstName += " (Edited)";
       // oItem.LastName += " (Updated)";
       // this.getView().getModel("empModel").refresh();
       // MessageToast.show("Employee Updated!");
   // } else {
       // MessageToast.show("Please select an employee to edit.");
   // }
//},
EditEmployee: function() {
   
    var oModel = this.getView().getModel("empModel");
    var oData = oModel.getData();
    var sPath = this.getView().byId("List").getSelectedItem().getBindingContext("empModel").getPath();
    var iIndex = parseInt(sPath.split("/").pop());

    // Get new values using native prompt
    var sNewFirstName = prompt("Enter new First Name:", oData.Employees[iIndex].FirstName);
    var sNewLastName = prompt("Enter new Last Name:", oData.Employees[iIndex].LastName);

    // Check if the user entered new values
    if (sNewFirstName && sNewLastName) {
        oData.Employees[iIndex].FirstName = sNewFirstName;
        oData.Employees[iIndex].LastName = sNewLastName;
        oModel.refresh();
        MessageToast.show("Employee Updated!");
    } else {
        MessageToast.show("Update cancelled or invalid data entered.");
    }
}

       
    });
});