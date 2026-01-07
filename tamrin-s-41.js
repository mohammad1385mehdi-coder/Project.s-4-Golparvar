var numberList= [12, 34, 31 ,2 ,1 ,4 ,66,7 ,8 , 9, 10,13,15,23,55,44,37,87,56,99];
var maxEven=null;
var maxOdd=null;

for(var i=0; i<numberList.length ; i++){
    var num= numberList[i];
    if(num%2==0){
        
        if(num>maxEven){   
            maxEven=num;     
        }
        else if(maxEven===null ){
            maxEven=num;
        }
    }
    else{
        if(num>maxOdd){
            maxOdd=num;
        }
        else if(maxOdd===null){
            maxOdd=num;
        }
    }
}

console.log("max-even:",maxEven);
console.log("max-odd:",maxOdd);


