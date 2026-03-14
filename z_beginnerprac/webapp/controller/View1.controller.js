sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("zbeginnerprac.controller.View1", {
        onInit() {
            var oData={
                students:[
                    
               ]
        }
            var oModel=new JSONModel(oData)
            this.getView().setModel(oModel,"ModelData")
        },
        // onAddStudent:function(){
        //     debugger;
        //     var oModel=this.getView().getModel("ModelData")
        //     var oModelData=oModel.getData()
        //     var oInput1=this.getView().byId("inputName").getValue();
        //     var oInput2=this.getView().byId("inputAge").getValue();
        //     oModelData.students.push({
        //         Name: oInput1,
        //         Age: oInput2
        //     });
        //      oModel.updateBindings();
        //      },
        //      onDeleteStudent:function(oEvent){
        //         debugger;
        //         var oModel=this.getView().getModel("ModelData")
        //         var oModelData=oModel.getData()
        //         var oEvent=oEvent.getSource().getBindingContext("ModelData")
        //         var sPath=oEvent.getPath();
        //         var iIndex=parseInt(sPath.split('/'))
        //         oModelData.students.splice(iIndex,1)
        //         oModel.updateBindings();




        //      }
        onAddStudent:function(){
            var oModel=this.getView().getModel("ModelData");
            var oModelData=oModel.getData()
            var Input1=this.getView().byId("inputName").getValue();
            var Input2=this.getView().byId("inputAge").getValue();
            oModelData.students.push({Name:Input1,Age:Input2});
            oModel.updateBindings();

        },
        onDeleteStudent:function(oEvent){
            var oModel=this.getView().getModel("ModelData");
            var oModelData=oModel.getData()
            var oEvent=oEvent.getSource().getBindingContext("ModelData")
            var sPath=oEvent.getPath();
            var iIndex=parseInt(sPath.split('/'))
            oModelData.students.splice(iIndex,1);
            oModel.updateBindings()

        }
            
    });
});