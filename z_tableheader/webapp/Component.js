sap.ui.define(
  ["sap/ui/core/UIComponent", "ztableheader/model/models","ztableheader/model/Employee"  ],
  (UIComponent, models,Employee) => {
    "use strict";

    return UIComponent.extend("ztableheader.Component", {
      metadata: {
        manifest: "json",
        interfaces: ["sap.ui.core.IAsyncContentCreation"],
      },

      init() {
        // call the base component's init function
        UIComponent.prototype.init.apply(this, arguments);

        // set the device model
        this.setModel(models.createDeviceModel(), "device");
          // set the employee model
          var oEmployeeModel = Employee.createEmployeeModel();
            this.setModel(oEmployeeModel, "employee");
       
        // enable routing
        this.getRouter().initialize();
      },
    });
  }
);
