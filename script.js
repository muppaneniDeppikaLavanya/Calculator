function appendValue(val){
    document.getElementById("display").value+=val;
}
function clearDisplay(){
    document.getElementById().value="";
}
function deleteLast(){
    let exp=document.getElementById("display").value;
    document.getElementById("display").value=exp.slice(0,-1);
}
function calculate(){
    try{
        let exp=document.getElementById("display").value;
        let result=eval(exp);
        document.getElementById("display").value=result;
    }
    catch{
        document.getElementById("display").value="Error";
    }
}