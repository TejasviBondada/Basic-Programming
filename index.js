function checkPrime(num){
    if(num<=1){
        return false;
    }
    for(let i=2;i<Math.loor(num/2);i++){
        if(num%i===0){
            return false;
        }
    }
    return true;
}