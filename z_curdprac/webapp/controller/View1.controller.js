sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/model/json/JSONModel",
       "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("zcurdprac.controller.View1", {
        onInit() {
            var oData={
                Employees:[
                    { ID:"1",FirstName: "John",LastName: "Doe" },
                    {ID:"2",FirstName: "Kira",LastName: "Knowledge" },
                    {ID:"3",FirstName: "Roger",LastName: "Rabbit" }
                ]
            };
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "empModel");
        },
        AddEmployee:function(){
            var oModel=this.getView().getModel("empModel")
            var oData=oModel.getData()
            var emp=
                {ID:"4",FirstName:"Adam",LastName:"USA" };
                oData.Employees.push(emp)
                oModel.refresh(); 
            MessageToast.show("New employee added!");
         },
         OnItemPress:function(oEvent){
            var oItem=oEvent.getSource().getBindingContext("empModel").getObject();
            oItem.FirstName=oItem.FirstName  +" (Andi)";
            oItem.LastName=oItem.LastName +" (bas)";
            this.getView().getModel("empModel").refresh();
            MessageToast.show("Employee updated!");
        },
        DeleteEmployee:function(oEvent){
            debugger;
            var oModel=this.getView().getModel("empModel");
            var oData=oModel.getData();
            //var sPath=oEvent.getSource().getBindingContext("empModel").getPath();
            var sPath = this.getView().byId("List").getSelectedItem().getBindingContext("empModel").getPath();
            var iIndex=parseInt(sPath.split("/").pop());
            oData.Employees.splice(iIndex,1);
            oModel.refresh();
         },



         

    });
});