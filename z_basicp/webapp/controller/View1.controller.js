sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
  ],
  (Controller, MessageToast, MessageBox, JSONModel) => {
    "use strict";

    return Controller.extend("zbasicp.controller.View1", {
      onInit() {
        var oData = {
          UserName: "",
          Password: "",
          ConfirmPassword: "",
          Email: "",
          MobileNumber: "",
          GenderIndex: -1,
          DOB: "",
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "form");
      },
      onSave() {
        debugger;

        const d = this.getView().getModel("form").getData();

        const genderIndex = d.GenderIndex;
        if (d.UserName === undefined || d.UserName.trim() === "") {
          MessageBox.error("Name required");
          return;
        }
        if (d.Password === undefined || d.Password.trim() === "") {
          MessageBox.error("Password required");
          return;
        }
        if (d.Password.trim().length < 6) {
          MessageBox.error("Password must be at least 6 characters");
          return;
        }
        if (d.Email === undefined || d.Email.trim() === "") {
          MessageBox.error("Email required");
          return;
        }
        if (!d.Email.includes("@")) {
          MessageBox.error("Email requires @");
          return;
        }
        if (d.MobileNumber === undefined || d.MobileNumber.trim() === "") {
          MessageBox.error("MobileNumber Required");
          return;
        }
        if (isNaN(d.MobileNumber)) {
          MessageBox.error("Mobile number must contain only digits");
          return;
        }
        if (d.MobileNumber.trim().length !== 10) {
          MessageBox.error("Mobile number must be exactly 10 digits");
          return;
        }
        if (
          d.confirmPassword.trim() === undefined ||
          d.confirmPassword.trim() === ""
        ) {
          MessageBox.error("Confirm Password Required");
          return;
        }
        if (d.confirmPassword !== d.Password.trim()) {
          MessageBox.error("Passwords do not match");
          return;
        }
        if (genderIndex === undefined || genderIndex === -1) {
          MessageBox.error("Gender required");
          return;
        }
        if ((!d.DOB == d.DOB.trim()) === "") {
          MessageBox.error("Date of Birth Required");
          return;
        }
        const today = new Date();
        const BirthDate = new Date(d.DOB);
        let age = today.getFullYear() - BirthDate.getFullYear();
        const monthdiff = today.getMonth() - BirthDate.getMonth();
        if (
          monthdiff < 0 ||
          (monthdiff === 0 && today.getDate() < BirthDate.getDate())
        ) {
          age--;
        }

        if (age < 18) {
          MessageBox.error("You must be at least 18 years old");
          return;
        }

        MessageBox.success("Saved!");
      },
    });
  }
);
