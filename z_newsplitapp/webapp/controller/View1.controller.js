sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel ) => {
    "use strict";

    return Controller.extend("znewsplitapp.controller.View1", {
        onInit() {
            var oData={
                "ProductDetail":[
                    {
                        name: "10\" Portable DVD player",
                        category: "Handhelds",
                        subcategory: "Electronics",
                        price: "449.99",
                        currency: "USD",
                        description: "10\" LCD Screen, storage battery holds up to 8 hours",
                        supplier: "Company A",
                        stock: "In Stock"
                    },
                    {
                        name: "1UMTS PDA",
                        category: "Handhelds",
                        price: "499.00",
                        currency: "USD",
                        description: "PDA with 3G and touchscreen",
                        supplier: "Company B",
                        stock: "Out of Stock"
                    },
                    {
                        name: "Audio/Video Cable Kit - 12 ft",
                        category: "Accessories",
                        subcategory: "Others",
                        price: "29.99",
                        currency: "EUR",
                        description: "Cable kit for home theater setups",
                        supplier: "Cable Pro",
                        stock: "In Stock"
                    },
                    {
                        name: "Basic Booster A",
                        category: "MP3 Player",
                        subcategory: "MP3-Player",
                        price: "45.00",
                        currency: "EUR",
                        description: "MP3 player with FM radio",
                        supplier: "AudioMax",
                        stock: "In Stock"
                    },
                    {
                        name: "Basic Booster B",
                        category: "MP3 Player",
                        subcategory: "MP3-Player",
                        price: "63.00",
                        currency: "EUR",
                        description: "MP3 player with Bluetooth support",
                        supplier: "AudioMax",
                        stock: "In Stock"
                    },
                    {
                        name: "Wireless Headphones",
                        category: "Audio",
                        subcategory: "Accessories",
                        price: "89.00",
                        currency: "USD",
                        description: "Over-ear wireless headphones with noise cancellation",
                        supplier: "SoundZone",
                        stock: "In Stock"
                    },
                    {
                        name: "Tablet Pro 12",
                        category: "Tablets",
                        subcategory: "Electronics",
                        price: "699.00",
                        currency: "USD",
                        description: "12-inch professional tablet with stylus support",
                        supplier: "TechTab",
                        stock: "Limited Stock"
                    },
                    {
                        name: "Smart Watch Gen 5",
                        category: "Wearables",
                        subcategory: "Smart Devices",
                        price: "199.99",
                        currency: "USD",
                        description: "Fitness tracking smart watch with AMOLED display",
                        supplier: "FitGear",
                        stock: "In Stock"
                    }

                ]
            };
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "oModelData");
            // Initialize the selectedProduct model
            var oSelectedProductModel = new JSONModel();
            this.getView().setModel(oSelectedProductModel, "selectedProduct");
},

//   onSelectProduct: function (oEvent) {
//         debugger;
//         var oModel = this.getView().getModel("oModelData");
//         var oData = oModel.getData();

//         // Get selected index from binding context path (e.g. /ProductDetail/1)
//         var oListItem = oEvent.getParameter("listItem");
//         var sPath =oListItem.getBindingContext("oModelData").getPath(); //"/ProductDetail/1"
//         var iIndex = parseInt(sPath.split("/")[2]); // extract the index (1)

//         var oSelectedProduct = oData.ProductDetail[iIndex];

//         // Add or override additional properties
//         var oDetailedData = {
//             ...oSelectedProduct,
//             stockStatus: oSelectedProduct.stock,
//             id: "HT-" + (1000 + Math.floor(Math.random() * 9000)),
//             rating: 4,
//             reviews: 7,
//             unitOfMeasure: "each",
//             length: 15,
//             width: 12,
//             height: 6,
//             weight: 0.75
//         };

//         // Set to selectedProduct model
//         var oSelectedModel = new sap.ui.model.json.JSONModel();
//         oSelectedModel.setData(oDetailedData);
//         this.getView().setModel(oSelectedModel, "selectedProduct");

//         sap.m.MessageToast.show("Selected: " + oSelectedProduct.name);
//     }
onSelectProduct: function (oEvent) {
    var oSelectedProduct =
        oEvent.getParameter("listItem").getBindingContext("oModelData").getObject();

    // Add extra properties directly
    oSelectedProduct.id = "HT-" + (1000 + Math.floor(Math.random() * 9000));
    oSelectedProduct.stockStatus = oSelectedProduct.stock;
    oSelectedProduct.rating = 4;
    oSelectedProduct.reviews = 7;
    oSelectedProduct.unitOfMeasure = "each";
    oSelectedProduct.length = 15;
    oSelectedProduct.width = 12;
    oSelectedProduct.height = 6;
    oSelectedProduct.weight = 0.75;

    // Set new model with selected product
    var oSelectedModel = new sap.ui.model.json.JSONModel(oSelectedProduct);
    this.getView().setModel(oSelectedModel, "selectedProduct");

    sap.m.MessageToast.show("Selected: " + oSelectedProduct.name);
}


    });
});