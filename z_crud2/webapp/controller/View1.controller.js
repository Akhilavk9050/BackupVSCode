sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("zcrud2.controller.View1", {
        onInit() {
            var oData={
                Employees:[
                    {ID:"1",FirstName:"John",LastName:"Doe"},
                    {ID:"2",FirstName:"Kira", LastName:"Knowledge"},
                    {ID:"3",FirstName:"Roger",LastName:"Rabbit"}
                 ]
                }
                var oModel=new JSONModel(oData)
                this.getView().setModel(oModel,"empModel")
        },
        onAdd:function(){
            var oModel=this.getView().getModel("empModel");
            var oData=oModel.getData()
            oData.Employees.push({ID:"4",FirstName:"Abhinav",LastName:"Kulkarni"})
            oModel.updateBindings(true)
            MessageToast.show("Employee Added")
        },
        onDelete:function(){
            var oModel=this.getView().getModel("empModel");
            var oData=oModel.getData();
            var sPath=this.getView().byId("List").getSelectedItem().getBindingContext("empModel").getPath();
            var iIndex=parseInt(sPath.split("/").pop())
            oData.Employees.splice(iIndex,1);
            oModel.updateBindings(true)
            MessageToast.show("Employee Deleted")
        },
        onEdit:function(){
            var oModel=this.getView().getModel("empModel");
            var oData=oModel.getData()
            var sPath=this.getView().byId("List").getSelectedItem().getBindingContext("empModel").getPath();
            var iIndex=parseInt(sPath.split("/").pop())
            var sNewFirstName=prompt("Enter FirstNewName",oData.Employees[iIndex].FirstName)
            var sNewLastName=prompt("Enter LastNewName",oData.Employees[iIndex].LastName)
            if(sNewFirstName&&sNewLastName){
                oData.Employees[iIndex].FirstName=sNewFirstName
                oData.Employees[iIndex].LastName=sNewLastName
                oModel.refresh()
                MessageToast.show("Employee Updated")

            }
            else{
                MessageToast.show("Invalid enter")
            }




        }
    });
});