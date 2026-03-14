sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("zdelete.controller.View1", {
    onInit() {
      var oData = {
        employees: [
          { name: "Akhila", city: "Bengaluru" },
          { name: "Pavan", city: "Hyderabad" },
          { name: "Ravi", city: "Pune" },
        ],
       };
       var oModel=new sap.ui.model.json.JSONModel(oData);
       this.getView().setModel(oModel);
    },
    onSelect:function(oEvent){
         var oItem = oEvent.getParameter("listItem");

      // store index of selected row
      this.iSelectedIndex =
        oItem.getBindingContext().getPath().split("/")[2];
    },
    onDelete:function(){
        var oModel=this.getView().getModel();
        var aEmployees=oModel.getProperty("/employees");
        aEmployees.splice(this.iSelectedIndex,1);
        oModel.setProperty("/employees",aEmployees);
    }

    
  });
});
