module.exports={
   addNumbers:function(a ,b){
    return a+b;
   },
   MultiplyNumbers:function(a,b){
    return a * b;
},
DivideNumbers:function(a,b){
    return a/b;
},
countArray:function(a,b){
    console.log(Array.length)
},
printJSONContent:function(jsonData){
    for(item in jsonData){
        console.log(item + "===>" +jsonData[item]);
    }
}
}