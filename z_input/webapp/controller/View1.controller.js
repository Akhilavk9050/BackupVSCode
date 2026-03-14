sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
  ],
  (Controller, Fragment, JSONModel, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("zinput.controller.View1", {
      onInit() {
        var oData = {
          ProductCollection: [
            { Name: "Akhila", Productid: "1" },
            { Name: "BakalaBayi", Productid: "1" },
            { Name: "Bhutan", Productid: "1" },
            { Name: "Daya", Productid: "1" },
            { Name: "Era", Productid: "1" },
          ],
        };
        var oModel = new JSONModel(oData);
        this.getView().setModel(oModel, "ModelData");
      },

      handleValueHelp: function () {
        debugger;
        var that = this;
        var oView = this.getView();

        // Create dialog lazily
        if (!this.byId("myDialog")) {
          Fragment.load({
            id: oView.getId(),
            name: "zinput.Fragments.valueHelp", // Path to your fragment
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
      handleValueHelpSearch: function (oEvent) {
        var sValue = oEvent.getParameter("value"); // text entered in search
        var oFilter = new Filter("Name", FilterOperator.Contains, sValue);

        var oBinding = oEvent.getSource().getBinding("items");
        oBinding.filter([oFilter]);
      },
      onSuggestionItemSelected: function (oEvent) {
        debugger;
        // Get the selected ListItem object
        var oSelectedItem = oEvent.getParameter("selectedItem");
        if (oSelectedItem) {
          var sKey = oSelectedItem.getKey(); // ProductId
          // Set the selected key into the Text control
          this.byId("selectedKeyIndicator").setText(sKey);
        }
      },
    });
  }
);
