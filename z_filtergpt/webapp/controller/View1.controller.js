sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zfiltergpt.controller.View1", {
        onInit() {
            var oData={
                employees:[
                    {name:"John Doe", city:"New York"},
                    {name:"Jane Smith", city:"Los Angeles"},
                    {name:"Sam Brown", city:"Chicago"},
                    {name:"Lisa White", city:"Houston"}
                ]
            };
            var oModel=new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel);
        },
            
        onFilter:function(){
           var sValue=this.getView().byId("nameFilter").getValue();
           var oTable=this.getView().byId("employeeTable");
           var oBinding=oTable.getBinding("items");
           var oFilter=new sap.ui.model.Filter("name",sap.ui.model.FilterOperator.Contains,sValue);
           oBinding.filter([oFilter]);
        },
        onClear:function(){
            this.byId("nameFilter").setValue();
            var oTable=this.getView().byId("employeeTable");
            var oBinding=oTable.getBinding("items");
            oBinding.filter([]);
        }
    });
 });