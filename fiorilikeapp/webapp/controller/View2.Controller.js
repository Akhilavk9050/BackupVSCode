sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
  "use strict";
  return Controller.extend("com.emc.fin.ap.controller.View2", {
    onInit: function () {},
    onBack: function () {
      var oApp = sap.ui.getCore().byId("idAppConFio");
      if (oApp) {
        oApp.back();
      }
    },
  });
});
sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
  "use strict";
  return Controller.extend("com.em.fin.ap.view2", {
    onInit: function () {},
  });
});
