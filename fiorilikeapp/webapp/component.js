sap.ui.define(["sap/ui/core/UIComponent"], function (UIComponent) {
  "use strict";
  return UIComponent.extend("com.emc.fin.ap.Component", {
    metadata: {
      manifest: "json",
    },
    init: function () {
      // call the base component's init function
      UIComponent.prototype.init.apply(this, arguments);
    },
    createContent: function () {
      var oView = new sap.ui.view({
        id: "idRootView",
        type: "XML",
        viewName: "com.emc.fin.ap.view.App",
      });

      var oView1 = new sap.ui.view({
        id: "idView1",
        type: "XML",
        viewName: "com.emc.fin.ap.view.View1",
      });

      var oView2 = new sap.ui.view({
        id: "idView2",
        type: "XML",
        viewName: "com.emc.fin.ap.view.View2",
      });
      var oAppCon = oView.byId("idAppConFio");
      oAppCon.addPage(oView1);
      oAppCon.addPage(oView2);
      return oView;
    },
    destroy: function () {
      // call the base component's destroy function
      UIComponent.prototype.destroy.apply(this, arguments);
    },
  });
});
