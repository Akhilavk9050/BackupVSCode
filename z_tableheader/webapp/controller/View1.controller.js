sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("ztableheader.controller.View1", {
    onInit() {
      this._oCreateDialog = null;
      var oEmployeeModel = this.getOwnerComponent().getModel("employee");

      // safety check
      if (!oEmployeeModel) {
        console.error("Employee model not found");
        return;
      }

      var aEmployees = oEmployeeModel.getProperty("/Employees");
      console.log("Employees:", aEmployees);
    },
    onCreate: function () {
      var oView = this.getView();

      if (!this._oCreateDialog) {
        this._oCreateDialog = sap.ui.xmlfragment(
          oView.getId(),
          "ztableheader.fragment.createemployee",
          this,
        );
        oView.addDependent(this._oCreateDialog);
      }

      this._oCreateDialog.open();
      this._resetValueStates();
    },
    onCancel: function () {
      this._oCreateDialog.close();
    },
    onAdd: function () {
      var oModel = this.getView().getModel("employee");
      var oForm = oModel.getProperty("/Form");
      // 👉 SIMPLE CHECK
      if (!oForm.EmpName || !oForm.Grade || !oForm.Role || !oForm.Company) {
        sap.m.MessageToast.show("Please fill all required fields");
        return; // ⛔ STOP HERE
      }
      var aEmployees = oModel.getProperty("/Employees");
      aEmployees.push(oForm);
      oModel.setProperty("/Employees", aEmployees);

      this._oCreateDialog.close();
      this._resetValueStates();
    },
    onEmpNameChange: function (oEvent) {
      debugger;
      var sValue = oEvent.getParameter("value"); // Get the input value
      var oInput = oEvent.getSource(); // Get the input control
      var oRegex = /^[A-Za-z\s]+$/; // Regex for alphabets and spaces
      if (!sValue) {
        // Check if empty
        oInput.setValueState("Error"); // Set error state
        oInput.setValueStateText("Employee Name is required"); // Set error text
        return;
      }
      if (!oRegex.test(sValue)) {
        // Validate against regex
        oInput.setValueState("Error");
        oInput.setValueStateText("Only alphabets and spaces are allowed");
        return;
      }
      oInput.setValueState("None"); // Clear error state
    },
    onEmpNoChange: function (oEvent) {
      var sEmpno = oEvent.getParameter("value");
      var oInput = oEvent.getSource();
      var oRegex = /^E\d+$/;
      if (!sEmpno) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Employee No is required");
        return;
      }
      if (!oRegex.test(sEmpno)) {
        oInput.setValueState("Error");
        oInput.setValueStateText(
          "Employee No should start with 'E' followed by numbers",
        );
        return;
      }
      oInput.setValueState("None");
    },

    onDOJChange: function (oEvent) {
      var oInput = oEvent.getSource(); // the DatePicker
      var oDate = oInput.getDateValue(); // JS Date
      var oToday = new Date();
      oToday.setHours(0, 0, 0, 0);

      if (!oDate) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Date of Joining is required");
        return;
      }

      if (oDate > oToday) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Date of Joining cannot be in the future");
        return;
      }

      oInput.setValueState("None");
    },
    onDOBChange: function (oEvent) {
      var oInput = oEvent.getSource();
      var oDOB = oInput.getDateValue();

      if (!oDOB) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Date of Birth is required");
        return;
      }

      var oToday = new Date();
      var iAge = oToday.getFullYear() - oDOB.getFullYear();

      if (iAge < 18) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Employee must be at least 18 years old");
        return;
      }

      oInput.setValueState("None");
    },
    onEmailChange: function (oEvent) {
      var oInput = oEvent.getSource();
      var sEmail = oInput.getValue();
      var oRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!sEmail) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Email is required");
        return;
      }

      if (!oRegex.test(sEmail)) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Invalid email format");
        return;
      }
      oInput.setValueState("None");
    },
    onPhoneChange: function (oEvent) {
      var oInput = oEvent.getSource();
      var sPhone = oInput.getValue();
      var oRegex = /^\d{10}$/;

      if (!sPhone) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Phone number is required");
        return;
      }
      if (!oRegex.test(sPhone)) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Phone number must be 10 digits");
        return;
      }
      oInput.setValueState("None");
    },
    onStateChange: function (oEvent) {
      debugger;
      var oModel = this.getView().getModel("employee");
      var sSelectedKey = oEvent.getSource().getSelectedKey();

      var aCities = oModel.getProperty("/CitiesMaster/" + sSelectedKey) || [];
      oModel.setProperty("/Cities", aCities);
    },
    onReset: function () {
      var oModel = this.getView().getModel("employee");
      var oEmptyForm = {
        EmpNo: "",
        EmpName: "",
        DateOfJoining: "",
        DOB: "",
        Gender: "",
        Grade: "",
        Role: "",
        Department: "",
        Company: "",
        EmploymentType: "",
        Email: "",
        Phone: "",
        EmergencyPhone: "",
        Address: "",
        City: "",
        State: "",
        Pincode: "",
      };

      oModel.setProperty("/Form", oEmptyForm);
      this._resetValueStates();
    },

    // onGoPress: function () {
    //   var oTable = this.byId("empTable");
    //   var oBinding = oTable.getBinding("items");

    //   var sGrade = this.byId("GradeMCB").getSelectedKey();
    //   var sRole = this.byId("roleMCB").getSelectedKey();
    //   var sCompany = this.byId("CompanyMCB").getSelectedKey();

    //   var aFilters = [];

    //   if (sGrade) {
    //     aFilters.push(new sap.ui.model.Filter("Grade", "EQ", sGrade));
    //   }

    //   if (sRole) {
    //     aFilters.push(new sap.ui.model.Filter("Role", "EQ", sRole));
    //   }

    //   if (sCompany) {
    //     aFilters.push(new sap.ui.model.Filter("Company", "EQ", sCompany));
    //   }

    //   oBinding.filter(aFilters);
    // },
    onGoPress: function () {
      var oTable = this.byId("empTable");
      var oBinding = oTable.getBinding("items");
      var aFilters = [];

      var aGrades = this.byId("GradeMCB").getSelectedKeys();
      var aRoles = this.byId("roleMCB").getSelectedKeys();
      var aCompanies = this.byId("CompanyMCB").getSelectedKeys();

      if (aGrades.length > 0) {
        aFilters.push(
          new sap.ui.model.Filter(
            "Grade",
            sap.ui.model.FilterOperator.EQ,
            aGrades,
          ),
        );
      }

      if (aRoles.length > 0) {
        aFilters.push(
          new sap.ui.model.Filter(
            "Role",
            sap.ui.model.FilterOperator.EQ,
            aRoles,
          ),
        );
      }

      if (aCompanies.length > 0) {
        aFilters.push(
          new sap.ui.model.Filter(
            "Company",
            sap.ui.model.FilterOperator.EQ,
            aCompanies,
          ),
        );
      }

      oBinding.filter(aFilters);
    },

    _resetValueStates: function () {
      this.byId("phoneInput").setValueState("None");
      this.byId("empNameInput").setValueState("None");
      this.byId("emailInput").setValueState("None");
      this.byId("dobInput").setValueState("None");
      this.byId("dojInput").setValueState("None");
      this.byId("empNoInput").setValueState("None");
    },
    onRowPress: function (oEvent) {
      var oContext = oEvent.getSource().getBindingContext("employee");
      var oSelectedEmployee = oContext.getObject();
      // 2️⃣ Set it into Form model
      var oModel = this.getView().getModel("employee");
      oModel.setProperty("/Form", { ...oSelectedEmployee });

      // 3️⃣ Open the same dialog
      this.onCreate();
    },
  });
});
