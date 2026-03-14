sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("zapprovalapp.controller.View1", {
        onInit() {
            var EmployeeData = {
                "EmployeeSet": [
                    {
                        EmpName: "John Doe",EmpID: "E001"
                    },
                    {
                        EmpName: "Jane Smith",EmpID: "E002"
                    },
                    {
                        EmpName: "Michael Johnson",EmpID: "E003"
                    }
                ]



            };

            this.getView().setModel(new sap.ui.model.json.JSONModel(EmployeeData), "employeeModel");
        }
    });
});