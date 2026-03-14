sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("ztodolist.controller.View1", {
        onInit() {
            
                var oData = {
                    TableData: [],  
                    newTask: ""  
                };
            
            var oModel=new JSONModel(oData)
            this.getView().setModel(oModel,"taskModel")
            this.setTask()
         },
        setTask:function(){
            debugger;
            var oModel = this.getView().getModel("taskModel");
            var oModelData = oModel.getData();
            var aArray=[{
                task:"Bathing",
                status:"Completed",
                Actions:"No"
            },];
            oModelData.TableData = aArray;
            oModel.updateBindings(true);
        },
        onAddTask:function(){
            var oModel=this.getView().getModel("taskModel")
            var oModelData=oModel.getData();
            var tasks = {  
                task: oModelData.newTask,
                status: "Pending",
                Actions: "None"
            };
            oModelData.TableData.push(tasks)
            oModel.updateBindings(true)
        },
        onCompleteTask:function(oEvent){
            debugger;
            var oModel=this.getView().getModel("taskModel")
            var oModelData=oModel.getData()
            var SelectedItem=oEvent.getSource().getBindingContext("taskModel");
            var iIndex = SelectedItem.getPath().split("/").pop();
             oModelData.TableData[iIndex].status = "Completed"
             oModel.updateBindings(true);
            MessageToast.show("Task marked as completed!");
        },
        onDeleteTask:function(){
            var oModel=this.getView().getModel("taskModel");
            var oModelData=oModel.getData()
            var selectedItem=oEvent.getSource().getBindingContext("taskModle");
                var iIndex=selectedItem.getPath().split("/").pop();
                oModelData.TableData.splice(iIndex,1)
                oModel.updateBindings(true)
                MessageToast.show("Deleted Successfully")
            

        }
    });
});       
    