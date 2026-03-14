sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("zdetail.controller.View1", {
        onInit() {
             var oData={
                employees:[],
                 newEmployee:{
                name : "",
                position : "",
                salary : ""

            }
            }
            var oModel=new JSONModel(oData)
            this.getView().setModel(oModel,"oModel")
        },
          onAddEmployee:function(){
            debugger;
            var oModel=this.getView().getModel("oModel")
            var oData=oModel.getData()
            var oNew=oData.newEmployee;
            var newId=oData.newEmployee.length+1;
            oData.employees.push({
                id:newId,
                name:oNew.name,
                position:oNew.position,
                salary:oNew.salary

            });
            oData.newEmployee={name:"",position:"",salary:""};
            oModel.refresh()
          },
          onDelete:function(oEvent){
            debugger;
            var oModel=this.getView().getModel("oModel");
            var oData=oModel.getData();
            var sPath = oEvent.getParameter("listItem").getBindingContext("oModel").getPath()
            var iIndex=parseInt(sPath.split("/").pop());
            oData.employees.splice(iIndex,1);
            oModel.refresh();
          }
    });
});