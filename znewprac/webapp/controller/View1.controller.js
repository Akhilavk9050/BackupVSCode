sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("znewprac.controller.View1", {
        onInit() 
         {
            var oData = {
                Employees: [
                    { Emp_Id: "1", Name: "John Doe", Salary: "50000", Age: "30", City: "New York" },
                    { Emp_Id: "2", Name: "Jane Smith", Salary: "60000", Age: "28", City: "Los Angeles" }
                ]
            };
            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel, "empModel");
            this.getView().getModel("empModel").refresh();
        },
       // onSelect: function (oEvent) {
           // debugger;
           // var oSelectedItem = oEvent.getSource().getSelectedItem().getBindingContext("empModel").getPath()
            
            
           // var myForm = this.getView().byId("cMyform");
           // myForm.bindElement({ path: oSelectedItem, model: "empModel" });
       // }
    //    onSelect: function(oEvent) {
    //     // Get the selected row data
    //     var oSelectedItem = oEvent.getSource().getSelectedItem();
    //     if (!oSelectedItem) {
    //         MessageToast.show("No item selected.");
    //         return;
    //     }

    //     var oSelectedData = oSelectedItem.getBindingContext("empModel").getObject();
        
    //     // Set Selected Employee Data to JSON Model
    //     var oModel = this.getView().getModel("empModel");
    //     oModel.setProperty("/SelectedEmployee", oSelectedData);
    // }
    onSelect:function(oEvent){
         debugger;
         var oItem = oEvent.getSource().getSelectedItem().getBindingContext("empModel").getObject()
          var oModel=this.getView().getModel("empModel");
          var oData=oModel.getData();
          oData.formData=oItem;
          oModel.updateBindings(true);
          MessageToast.show("Employee Updated")
     },
    
    // oUpdateEmpPopup:function(oEvent){
    //     debugger;
    //     var oModel=this.getView().getModel("empModel");
    //     var oData=oModel.getData();
    //     var sPath=this.getView().byId("_IDGenTable1").getSelectedItem().getBindingContext("empModel").getPath()
    //     var iIndex=parseInt(sPath.split("/").pop())
    //     var sNewID=prompt("Enter new ID",oData.Employees[iIndex].Emp_Id)
    //     var sNewName=prompt("Enter new Name",oData.Employees[iIndex].Name)
    //     var sNewSalary=prompt("Enter new Salary",oData.Employees[iIndex].Salary)
    //     var sNewAge=prompt("Enter new Age",oData.Employees[iIndex].Age)
    //     if(sNewID&&sNewName&&sNewSalary&&sNewAge){
    //         oData.Employees[iIndex].Emp_Id=sNewID;
    //         oData.Employees[iIndex].Name=sNewName;
    //         oData.Employees[iIndex].Salary=sNewSalary;
    //         oData.Employees[iIndex].Age=sNewAge;
    //         oModel.refresh()
    //         MessageToast.show("Employee Updated")
    //     }
    //     else{
    //         MessageToast.show("Invalid")
    //     }

    // }
     oUpdateEmp:function(){
         debugger;
         var oModel = this.getView().getModel("empModel");
var oData = oModel.getData();

oData.Employees.push({ ...oData.formData });  // Add form data to table

oModel.refresh();  // Refresh UI
MessageToast.show("Employee Added!");
       

     }




    // oUpdateEmp: function() {
    //     var oModel = this.getModel("empModel");
    //     var oData = oModel.getData();
    //     var oNewEntry = {
    //         name: this.byId("nameInput").getValue(),
    //         value: this.byId("valueInput").getValue()
    //     };
    //     oData.data.push(oNewEntry);
    //     oModel.setData(oData);
    // }
    });
    
});