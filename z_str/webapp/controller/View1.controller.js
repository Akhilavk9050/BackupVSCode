sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("zstr.controller.View1", {
    onInit() {},
    OnP: function () {
      debugger;
      var oInput = this.getView().byId("Text");
      var res = oInput.getValue(); //akhila
      res = res.toUpperCase();
      var aArray = [];
      for (var i = 0; i < res.length; i++) {
        if(res[i] !== " "){//ignore 'Space'
        var iCount = 0;
        var obj = {};
        var bFlag = true;
        if (aArray.length > 0) {
          for (var k = 0; k < aArray.length; k++) {
            if (res[i] === aArray[k].Key) {
              bFlag = false;
            }
          }
        }
        if (bFlag) {
          for (var j = 0; j < res.length; j++) {
            //j = a
            if (res[i] === res[j]) {
              //a === a
              iCount = iCount + 1;
              obj = { Key: res[i], Count: iCount };
            }
          }
          aArray.push(obj);
        }
      }
    }
      debugger;
      console.log(aArray);
    },
  });
});
