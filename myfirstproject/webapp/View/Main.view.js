sap.ui.jsview("myfirstproject.webapp.view.Main", {
    getControllerName: function() {
        return "myfirstproject.webapp.controller.Main";
    },
    createContent: function(oController) {
       var oButton = new sap.m.Button({
        id: "idMainButton",
        text: "Press Me",
        });
        return oButton;
    }
});