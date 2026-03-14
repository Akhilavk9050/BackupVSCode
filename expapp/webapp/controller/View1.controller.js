sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("expapp.controller.View1", {
    onInit() {},
    _getDialog: function () {
      if (!this._pDialog) {
        // store promise so repeated calls reuse the same instance
        this._pDialog = sap.ui.core.Fragment.load({
          name: "expapp.Fragments.sightings", // adjust to your namespace
          controller: this,
        }).then(
          function (oDialog) {
            // when loaded, add as dependent so it inherits models and is destroyed with view
            this.getView().addDependent(oDialog);
            return oDialog;
          }.bind(this)
        );
      }
      return this._pDialog;
    },
  });
});
