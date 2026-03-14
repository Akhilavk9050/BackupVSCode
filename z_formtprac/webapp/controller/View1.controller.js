sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "zformtprac/model/formatter"

], (Controller,JSONModel,formatter) => {
    "use strict";

    return Controller.extend("zformtprac.controller.View1", {
        formatter: formatter,
        onInit() {
            var oData={
                Employees:[
                    {firstName:"Akhila", lastName:"Kulkarni",Phone:"778768767656"},
                    {firstName:"Pavan", lastName:"Kumar",Phone:"88786756756"},
                    {firstName:"Pratyush",lastName:"Kulkarni"}
                ]
            };
            var oModel=new JSONModel(oData)
            this.getView().setModel(oModel,"ModelData");
        }
    });
});