sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/sap/fiori/ztestcrud/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("com.sap.fiori.ztestcrud.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // Sample JSON Data
            var oData = {
                Employees: [
                    { id: 1, name: "John Doe", age: 30, department: "IT" },
                    { id: 2, name: "Jane Smith", age: 28, department: "HR" },
                    { id: 3, name: "Mark Brown", age: 35, department: "Finance" }
                ]
            };

            // Create a JSON model and set data
            var oModel = new JSONModel(oData);
            this.setModel(oModel, "empModel");

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});