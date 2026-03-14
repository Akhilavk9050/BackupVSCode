sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("zsimplegpt.controller.View1", {
    onInit() {
      var oModel = new sap.ui.model.json.JSONModel({
       students:[
        {name:"Akhila",age:22},
        {name:"Kavya",age:21},
        {name:"Rohit",age:23}
       ],
       selectedStudent:{}
      });
      this.getView().setModel(oModel);
    },
   onAdd:function(){
    var oModel=this.getView().getModel();
    var inp1=this.getView().byId("inpName").getValue();
    var inp2=this.getView().byId("inpAge").getValue();
    var astudents=oModel.getProperty("/students");
    astudents.push({name:inp1,age:parseInt(inp2)});
    oModel.setProperty("/students",astudents);
   },
  

  });
});
