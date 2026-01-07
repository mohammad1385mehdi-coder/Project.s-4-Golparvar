var numberList= [12, 34, 31 ,2 ,1 ,12 ,66,7 ,12 , 9, 10,12,15,23,55,12,37,87,56,99];
for(var i=0; i<numberList.length ; i++){
    /*var num= numberList[i];*/
    var count= 0;
    for(var j=0; j<numberList.length ; j++){
        if(numberList[i]===numberList[j]){
            count=count+1;
        }
    }
if(count>1){
        console.log("count of number:",count)
        break;
}
}



