sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
     "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"

], (Controller,JSONModel,Filter,FilterModel) => {
    "use strict";

    return Controller.extend("zdropdownfilter.controller.View1", {
        onInit() {
            var oData={}
            var oModel=new JSONModel(oData)
            this.getView().setModel(oModel,"SelectModel")
            this.SetTabData()
        },
        SetTabData:function(){
            var oModel=this.getView().getModel("SelectModel")
            var oModelData=oModel.getData();
            var aArray=[
                {ID:"1",
                    Name:"Abhinav",
                    Grade:"A+"
                },
                {ID:"2",
                    Name:"Bindu",
                    Grade:"A+"
                },
                {ID:"3",
                    Name:"Bharathi",
                    Grade:"A+"
                },
                {ID:"4",
                    Name:"Bhanuskindi",
                    Grade:"A+"
                },
                {ID:"5",
                    Name:"Rocket",
                    Grade:"A+"
                },
                {ID:"6",
                    Name:"Chota Matka",
                    Grade:"A+"
                },
                {ID:"7",
                    Name:"Matkasur",
                    Grade:"A+"
                },
                {ID:"8",
                    Name:"Machli",
                    Grade:"A+"
                },
                {ID:"9",
                    Name:"Balram",
                    Grade:"A+"
                },
                {ID:"10",
                    Name:"Paarwali",
                    Grade:"A+"
                },
                {ID:"11",
                    Name:"Bajrang",
                    Grade:"A+"
                },
                {ID:"12",
                    Name:"Collarwali",
                    Grade:"A+"
                },
                {ID:"13",
                    Name:"ArrowHead",
                    Grade:"A+"
                },
                {ID:"14",
                    Name:"Riddhi",
                    Grade:"A+"
                },
                {ID:"15",
                    Name:"Siddhi",
                    Grade:"A+"
                },
                {ID:"16",
                    Name:"Maya",
                    Grade:"A+"
                },
                {ID:"17",
                    Name:"Bijli",
                    Grade:"A+"
                },
                {ID:"18",
                    Name:"Mowgli",
                    Grade:"A+"
                },
                 {ID:"19",
                    Name:"S3",
                    Grade:"A+"
                },
                {ID:"20",
                    Name:"Bheem",
                    Grade:"A+"
                }, ]
                oModelData.TableData=aArray 
                oModel.updateBindings(true)
             },
             onGradeFilter:function(oEvent){
                var selectedKey=oEvent.getParameter("selectedItem").getKey();
                var oTable=this.byId("studentTable");
                var oBinding=oTable.getBinding("items");
                var oFilter = new sap.ui.model.Filter("Grade", sap.ui.model.FilterOperator.EQ,selectedKey)
                oBinding.filter([oFilter])



             }
    });
});