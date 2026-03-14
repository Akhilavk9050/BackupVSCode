sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("zpracu.controller.View1", {
        onInit() {
            var oData={}
            var oModel=new JSONModel(oData)
            this.getView().setModel(oModel,"Modelset")
          this.setTableData()
          this.setFormData()
            
        },
        setTableData: function () {
            var oModel = this.getView().getModel("Modelset");
            var oModelData = oModel.getData();
            var aArray = [
              {
                RegNo: "123",
                FirstName: "Pratyush",
                LastName: "Kulkarni",
                DOB: new Date(),
                Grade: "A+",
                Class: "LKG",
              },
              
            ];
            oModelData.TableData = aArray;
            oModel.updateBindings(true);
          },
          setFormData: function () {
            var oModel = this.getView().getModel("Modelset");
            var oModelData = oModel.getData();
            var object = {
              RegNo: "",
              FirstName: "",
              LastName: "",
              DOB: new Date(),
              Grade: "",
              Class: "",
            };
            oModelData.FormData = object;
            oModel.updateBindings(true);
          },
    
          onAdd: function () {
            debugger
            var oModel = this.getView().getModel("Modelset"); 
            var oData = oModel.getData(); 
            var oNewEntry = {
                RegNo: oData.FormData.RegNo,
                FirstName: oData.FormData.FirstName,
                LastName: oData.FormData.LastName,
                DOB: oData.FormData.DOB,
                Grade: oData.FormData.Grade,
                Class: oData.FormData.Class
            };
        
        
            oData.TableData.push(oNewEntry);
            oModel.updateBindings(true);
        },
        // onSelectRow:function(oEvent){
        //     debugger
        //     var oModel=this.getView().getModel("Modelset")
        //     var oData=oModel.getData();
        //     var oSelectedData=oEvent.getParameter("listItem").getBindingContext("Modelset").getObject();
        //     oData.FormData={
        //         RegNo: oSelectedData.RegNo,
        //         FirstName: oSelectedData.FirstName,
        //         LastName: oSelectedData.LastName,
        //         DOB: oSelectedData.DOB,
        //         Grade: oSelectedData.Grade,
        //         Class: oSelectedData.Class
        //     },
        //     oModel.updateBindings(true);

        // },
        
      onSelectRow:function(oEvent){
        debugger;
        var oModel = this.getView().getModel("Modelset");
        var oData = oModel.getData();
        var oContext = oEvent.getParameters().listItem.getBindingContext("Modelset");
        var oDataset = oContext.getObject();
        var iPath = oContext.getPath().split('/').pop();
        var object = {
            "RegNo": oDataset.RegNo,
            "FirstName": oDataset.FirstName,
            "LastName": oDataset.LastName,
            "DOB": oDataset.DOB,
            "Grade": oDataset.Grade,
            "Class": oDataset.Class,
          };
        oData.FormData = object;
        oData.Path = iPath;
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
        },
        onUpdate:function(){
            debugger
              var oModel = this.getView().getModel("Modelset");
              var oData = oModel.getData();
               oData.TableData[oData.Path] = oData.FormData;
               oModel.updateBindings(true);
             }
    });
});