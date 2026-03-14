sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"],
  (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.sap.fiori.sdms.zsdms.controller.View1", {
      onInit() {
        var oData = {};
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "StudentModel");
        this.setTableData();
        this.setFormData();
      },

      setTableData: function () {
        var oModel = this.getView().getModel("StudentModel");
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
        var oModel = this.getView().getModel("StudentModel");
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

      onAdd:function(){
        debugger;
        var oModel = this.getView().getModel("StudentModel");
        var oModelData = oModel.getData();
        var object = {
            "RegNo": oModelData.FormData.RegNo,
            "FirstName": oModelData.FormData.FirstName,
            "LastName": oModelData.FormData.LastName,
            "DOB": oModelData.FormData.DOB,
            "Grade": oModelData.FormData.Grade,
            "Class": oModelData.FormData.Class,
          };
        oModelData.TableData.push(object);
        oModel.updateBindings(true);
      },

      onSelectRow:function(oEvent){
        debugger;
        var oModel = this.getView().getModel("StudentModel");
        var oModelData = oModel.getData();
        var oContext = oEvent.getParameters().listItem.getBindingContext("StudentModel");
        var oData = oContext.getObject();
        var iPath = oContext.getPath().split('/').pop();
        var object = {
            "RegNo": oData.RegNo,
            "FirstName": oData.FirstName,
            "LastName": oData.LastName,
            "DOB": oData.DOB,
            "Grade": oData.Grade,
            "Class": oData.Class,
          };
        oModelData.FormData = object;
        oModelData.Path = iPath;
        oModel.updateBindings(true);
      },

      onUpdate:function(){
        var oModel = this.getView().getModel("StudentModel");
        var oModelData = oModel.getData();
        oModelData.TableData[oModelData.Path] = oModelData.FormData;
        oModel.updateBindings(true);
      }

    });
  }
);
