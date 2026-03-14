sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/ui/core/Fragment",
  ],
  (Controller, JSONModel, ODataModel, Fragment) => {
    "use strict";

    return Controller.extend("zpuma.controller.View1", {
      onInit() {
        var oData = {
          TableData: [],
          FormData: {},
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "ModelData");
        var sURL = this.getOwnerComponent().getModel().sServiceUrl;
        this.oDataModel = new ODataModel(sURL);
        this.oDataModel.setUseBatch(false);
        this.getProducts();
        //this.getCity();
        this.onPressReset();
      },

      onPressReset: function () {
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();
        oModelData.FormData = {
          EmployeeID: "",
          GenderSelectedIndex: 0,
          LastName: "",
          FirstName: "",
          Designation: "",
          DateOfBirth: "",
          Address: "",
          City: "",
          Region: "",
          PostalCode: "",
          Country: "",
          Age: "",
        };
        oModel.updateBindings(true);
      },
      getProducts: function () {
        var that = this;
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();
        let oFilter = [];
        var sEntityset = "/Employees";
        this.oDataModel.read(sEntityset, {
          success: function (oData) {
            // oModelData.FormData = oData.results[0];
            // oModelData.FormData.City = "Paris";
            oModelData.TableData = oData.results;
            oModel.updateBindings(true);
            //var oJSONModel = new JSONModel({ results: oData.results });
            //that.getView().setModel(oJSONModel, "products");
            //MessageToast.show("Data loaded successfully!");
          },
          error: function (oError) {
            var sText = JSON.parse(oError.responseText).error.message.value;
            MessageToast.show(sText);
          }, 
        });
      },
      getCity: function () {
        var that = this;
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();
        let oFilter = [];
        var sEntityset = "/Customer_and_Suppliers_by_Cities";
        this.oDataModel.read(sEntityset, {
          success: function (oData) {
            oModelData.TableData = oData.results;

            oModel.updateBindings(true);
            //var oJSONModel = new JSONModel({ results: oData.results });
            //that.getView().setModel(oJSONModel, "products");
            //MessageToast.show("Data loaded successfully!");
          },
          error: function (oError) {
            var sText = JSON.parse(oError.responseText).error.message.value;
            MessageToast.show(sText);
          },
        });
      },
      onValueHelp: function () {
        debugger;
        var that = this;
        var oView = this.getView();

        // Create dialog lazily
        if (!this.byId("myDialog")) {
          Fragment.load({
            id: oView.getId(),
            name: "zpuma.fragments.valuehelpdialog", // Path to your fragment
            controller: this,
          }).then(function (oDialog) {
            // Connect dialog to the view (models, lifecycle)
            oView.addDependent(oDialog);
            oDialog.open();
          });
        } else {
          this.byId("myDialog").open();
        }
      },
      onSelectRow: function (oEvent) {
        debugger;
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();

        var oContext = oEvent
          .getParameter("listItem")
          .getBindingContext("ModelData");
        var oSelectedData = oContext.getObject();

        oModelData.FormData = {
          EmployeeID: oSelectedData.EmployeeID,
          FirstName: oSelectedData.FirstName,
          LastName: oSelectedData.LastName,
          GenderSelectedIndex: 0,
          Designation: oSelectedData.Designation,
          DateOfBirth: oSelectedData.DateOfBirth,
          Address: oSelectedData.Address,
          City: oSelectedData.City,
          Region: oSelectedData.Region,
          PostalCode: oSelectedData.PostalCode,
          Country: oSelectedData.Country,
        };

        oModel.updateBindings(true);
      },

      onAdd: function () {
        debugger;
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();

        // Step 1: Get form data (already in oData.FormData)
        var oNewData = {
          EmployeeID: oModelData.FormData.EmployeeID,
          GenderSelectedIndex: 0,
          LastName: oModelData.FormData.LastName,
          FirstName: oModelData.FormData.FirstName,
          Designation: oModelData.FormData.Designation,
          DateOfBirth: oModelData.FormData.DateOfBirth,
          Address: oModelData.FormData.Address,
          City: oModelData.FormData.City,
          Region: oModelData.FormData.Region,
          PostalCode: oModelData.FormData.PostalCode,
          Country: oModelData.FormData.Country,
          Age: oModelData.FormData.Age,
        };

        // Step 2: Push to TableData array
        oModelData.TableData.push(oNewData);
        oModel.updateBindings(true);
      },
      onDelete: function (oEvent) {
        debugger;
        var oModel = this.getView().getModel("ModelData");
        var oModelData = oModel.getData();
        var oContext = oEvent
          .getParameter("listItem")
          .gertBindingContext("ModelData");
        var iIndex = oContext.getPath().split("/").pop();
        oModelData.TableData.splice(iIndex, 1);
        oModel.updateBindings(true);
      },
    });
  }
);
