sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
  "use strict";
  return Controller.extend("com.emc.fin.ap.controller.View1", {
    onInit: function () {},
    onNext: function () {
      var oApp = sap.ui.getCore().byId("idAppConFio");
      if (oApp) {
        oApp.to("idView2");
      }
    },
  });
});
sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
  "use strict";

  return Controller.extend("com.em.fin.ap.view1", {
    onInit: function () {},
  });
});
