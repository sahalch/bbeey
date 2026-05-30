function cal(a,b,op){
    if(op === "+"){
        console.log(a+b);
    }
    else if(op === "-"){
        console.log(a-b);
    }
    else if(op === "*"){
        console.log(a*b);
    }
    else if(op === "/"){
        console.log(a/b);
    }
    else{
        console.log("invalid operation");
    }
}
cal(5,10,"+");