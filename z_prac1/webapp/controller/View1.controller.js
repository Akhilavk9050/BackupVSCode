sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
     "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("zprac1.controller.View1", {
        onInit() {
            var oData={}
                var oModel=new JSONModel(oData);
                this.getView().setModel(oModel,"oModeldemo");
                this.setTableDate();
                this.setFromData();
            },
            setTableDate:function(){
                var oModel=this.getView().getModel("oModeldemo");
                var oData=oModel.getData();
                var aArray=[
                    { 
                        RegNo:"123",
                        FirstName:"Pratyush",
                        LastName:"Kulkarni",
                        DOB:new Date(),
                        Grade:"A+",
                        Class:"LKG",
                    },]
                    oData.TableData=aArray;
                    oModel.updateBindings(true);
                },
            setFromData:function(){
                    var oModel=this.getView().getModel("oModeldemo")
                    var oData=oModel.getData();
                    var object={ 
                        RegNo: "",
                        FirstName: "",
                        LastName: "",
                        DOB: new Date(),
                        Grade: "",
                        Class: "",
                     };
                     oData.formData=object;
                     oModel.updateBindings(true);
                     },
            onAdd:function(){
                debugger;
                var oModel=this.getView().getModel("oModeldemo")
                var oData=oModel.getData();
                var oNewEntry = {
                    RegNo:oData.formData.RegNo,
                    FirstName:oData.formData.FirstName,
                    LastName:oData.formData.LastName,
                    DOB:oData.formData.DOB,
                    Grade:oData.formData.Grade,
                    Class:oData.formData.Class
                 };
                 oData.TableData.push(oNewEntry)
                 oModel.updateBindings(true)
                 oModel.refresh(true);    
                 },
                 onSelectRow:function(oEvent){
                    debugger;
                    var oModel=this.getView().getModel("oModeldemo")
                    var oData=oModel.getData()
                    var oContext=oEvent.getParameters().listItem.getBindingContext("oModeldemo");
                    var oDataset = oContext.getObject();
                    var iPath = oContext.getPath().split('/').pop();
                    var object={
                        "RegNo": oDataset.RegNo,
                        "FirstName": oDataset.FirstName,
                        "LastName": oDataset.LastName,
                        "DOB": oDataset.DOB,
                        "Grade": oDataset.Grade,
                        "Class": oDataset.Class,
                     };
                     oData.FormData = object;
                     //oData.Path = iPath;
                     oModel.updateBindings(true);
                    },
                    onReset:function(){
                        var oModel = this.getView().getModel("Modelset"); 
                        var oData = oModel.getData(); 
                        oData.FormData = {
                        RegNo: "",
                        FirstName: "",
                        LastName: "",
                        DOB: new Date(),
                        Grade: "",
                        Class: "",
                    };
                    oData.Path = null;
                    oModel.updateBindings(true);
                 }
    });
});