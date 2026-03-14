sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "zformatter/model/Formatter"  // << Import here

], (Controller,JSONModel,formatter) => {
    "use strict";

    return Controller.extend("zformatter.controller.View1", {
        formatter: formatter,
        onInit() {
            var oData = {
                Students: [
                    { name: "John", age: 25 },
                    { name: "Robin", age: 26 },
                    { name: "Jack", age: 24 },
                    { name: "Smith", age: 27 },
                    { name: "Shane", age: 32 },
                    { name: "Sachin", age: 29 },
                    { name: "Yuvi", age: 30 },
                    { name: "Jane", age: 22 },
                    { name: "Tom", age: 17 }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel,"ModelData");
            // Set the formatter model
            //this.getView().setModel(Formatter, "formatter");
        }

    });
});