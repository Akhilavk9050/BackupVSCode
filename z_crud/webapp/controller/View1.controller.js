sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("zcrud.controller.View1", {
        onInit() {
            var oData={
                Employees:[
                    {FirstName:"John",LastName:"Doe"},
                    {FirstName:"Kira",LastName:"Knowledge"},
                    {FirstName:"Roger",LastName:"Rabbit"}
                 ],
                 newEmplyoee:{FirstName:"",LastName:""}
            };
            var oModel=new JSONModel(oData);
            this.getView().setModel(oModel,"oModelData");
        },
        onAddEmployee:function(){
            var oModel=this.getView().getModel("oModelData");
            var oData=oModel.getData();
            oData.Employees.push({
                FirstName:oData.newEmplyoee.FirstName,
                LastName:oData.newEmplyoee.LastName
            });
            oData.newEmplyoee={FirstName:"",LastName:""};
            oModel.updateBindings(true);
            MessageToast.show("Employee Added")
        },
       // onAdd: function () {
           // var oModel = this.getView().getModel("oModelData");
           // var oData = oModel.getData();
           // oData.Employees.push({ firstname: "New", lastname: "Employee" });
           // oModel.updateBindings(true);
           // MessageToast.show("Employee Added!");
       // },
       //onAdd: function () {
        //var oModel = this.getView().getModel("empModel");
        //var oData = oModel.getData();

        //var sFirstName = this.getView().byId("firstNameInput").getValue();
        //var sLastName = this.getView().byId("lastNameInput").getValue();

        //if (!sFirstName || !sLastName) {
            //alert("Enter both Firstname and Lastname!");
           // return;
        //}

        //oData.Employees.push({ firstname: sFirstName, lastname: sLastName });
        //oModel.refresh();

        //this.getView().byId("firstNameInput").setValue("");
      //  this.getView().byId("lastNameInput").setValue("");
    //},
    onDelete:function(oEvent){
        var oModel=this.getView().getModel("oModelData");
        var oData=oModel.getData();
        var sPath=oEvent.getSource().getBindingContext("oModelData").getPath();
        var iIndex=parseInt(sPath.split("/").pop());
        oData.Employees.splice(iIndex,1);
        oModel.refresh();
     },
    //  onEdit:function(oEvent){
    //     var oItem=oEvent.getSource().getBindingContext("oModelData")
    //     oItem.FirstName=this.getView().byId("FirstNameInput").getValue();
    //     oItem.LastName=this.getView().byId("LastNameInput").getValue();
    //     this.getView().getModel("oModelData").refresh()
    // }


    });
});