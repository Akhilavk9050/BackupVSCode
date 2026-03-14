sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.sap.fiori.demo.controller.View12", {
        onInit() {
            var oData={};
            var oModel=new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel,"oModelData");

        },
        setData:function(){
            var oModel=this.getView().getModel("oModelData");
            var oModel=oModel.getData()
            var aa=[
                {
                    "SupplierName":"Anushka",
                    "Street":"MH Road",
                    "HouseNumber":"123",
                    "ZIPCode":"3436",
                    "City":"Mumbai"

            },
            {
                "SupplierName":"Ambika",
                "Street":"NH Road",
                "HouseNumber":"456",
                "ZIPCode":"8765",
                "City":"Banglore"

        },
        {
            "SupplierName":"Ambali",
            "Street":"CH Road",
            "HouseNumber":"789",
            "ZIPCode":"76455",
            "City":"Delhi"

    },
    {
        "SupplierName":"Ambuja",
        "Street":"DH Road",
        "HouseNumber":"567",
        "ZIPCode":"9098765",
        "City":"San francisco"

},
        {
"SupplierName":"Ambuja",
"Street":"DH Road",
"HouseNumber":"567",
"ZIPCode":"9098765",
"City":"San francisco"
}]
oModelData.Items=aa;
oModel.updateBindings(true)




        }
        
    });
});