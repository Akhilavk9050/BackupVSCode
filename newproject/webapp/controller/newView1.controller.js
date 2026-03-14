sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/m/MessageToast",
    "sap/m/MessageBox"
], (Controller,MessageToast,MessageBox) => {
    "use strict";

    return Controller.extend("com.sap.fiori.newproject.controller.newView1", {
        onInit() {
            var oData={
                username:"",
                Password:""

            };
            var oModel=new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel,"oModelData")
            this.slogin()
        },
        slogin:function(){
            var oModel = this.getView().getModel("oModelData");
            var sUsername = oModel.getProperty("/username");
            var sPassword = oModel.getProperty("/Password");
            //if (!sUsername || !sPassword) {
              //  MessageBox.error("Please enter both username and password.");
                //return;
            //}

            // Simulate login logic (replace with actual backend call)
            if (sUsername === "admin" && sPassword === "password") {
                MessageToast.show("Login successful!");
                // Navigate or perform post-login logic
            } else {
                MessageBox.error("Invalid username or password.");
            }


        }
    });
});