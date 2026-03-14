sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
     "sap/m/MessageToast",
     "sap/ui/model/json/JSONModel"

], (Controller,Fragment,MessageToast,JSONMOdel) => {
    "use strict";

    return Controller.extend("zfragment.controller.View1", {
        onInit() {
          var oData = {
            "DialogData":{
              "Name":"",
              "Grade":""
            }
          }
          var oModel = new JSONMOdel(oData);
          this.getView().setModel(oModel,"ModelData");

        },
        onOpenDialog: function () {
            var oView = this.getView();
            var oModel = this.getView().getModel("ModelData");
            var oModelData = oModel.getData();
            oModelData.DialogData = {
              "Name":"",
              "Grade":""
            }
            oModel.updateBindings(true);
            if (!this.byId("studentDialog")) {
              Fragment.load({
                id: oView.getId(),
                name: "zfragment.view.Dialog",
                controller: this
              }).then(function (oDialog) {
                oView.addDependent(oDialog);
                oDialog.open();
              });
            } else {
              this.byId("studentDialog").open();
            }
          },
          onDialogOk:function(){
            var oModel = this.getView().getModel("ModelData");
            var oModelData = oModel.getData();
            var oData = oModelData.DialogData;
            var oDialog=this.byId("studentDialog");
            //var name=sap.ui.getCore().byId("inputName").getValue();
            //var grade=sap.ui.getCore().byId("inputGrade").getValue();
            MessageToast.show("Student:" + oData.Name +" | Grade: " +oData.Grade );
            oDialog.close();
          },
          onDialogCancel:function(){
            this.byId("studentDialog").close();
          }
    });
});