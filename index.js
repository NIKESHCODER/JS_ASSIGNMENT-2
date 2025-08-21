// question 1

let result;
function findGrades(marks){
    
    switch(true){

        case (marks>=41 && marks<=50):{
            result="A";
            break;
        }

        case(marks>=31 && marks<=40):{
            result="B";
            break;
        }

        case (marks>=21 && marks<=30):{
            result="C";
            break;
        }

        case (marks>=11 && marks<=20):{
            result="D";
            break;
        }

        default :{
            result="E";
        }
    }
    return result;
}

console.log(findGrades(23));


// question 2

function getValue(character){
    let value;
    switch(true){
    case(character=="P" || character=="p"):{
        value="PrepBytes";
    }
    
    case(character=="z" || character=="Z"):{
        value="Zenith";
    }

    case(character=="E" || character=="e"):{
        value="Expert Coder";
    }

    case(character=="D" || character=="d"):{
        value="Data Structure";
    }

    default:{
        value="there is no value corresponding to this character";
    }
}
return value;
}

console.log(getValue("m"));


// question 3

function MaxOutOf3(num1, num2, num3){
    let result;
    if((num1==num2) && (num2==num3)){
        result=-1;
        return result;
    }

    if(num1>=num2 && num1>=num3){
        result=num1;
    }
    else if(num2>=num3){
        result=num2;
    }
    else{
        result=num3;
    }

    return result;
}

console.log(MaxOutOf3(4,4,4));


// question 4

function findSecondSmallest(x,y,z){
    let smallest=-1;
    let second_smallest=-1;

    if(x<y && x<z){
        smallest=x;
        if(y<z){
            second_smallest=y;
        }
        else{
            second_smallest=z;
        }
    }
    else if(y<z){
        smallest=y;
        if(x<z){
            second_smallest=x;
        }
        else{
            second_smallest=z;
        }
    }
    else{
        if(x<y){
            second_smallest=x;
        }
        else{
            second_smallest=y;
        }
    }
return second_smallest;

}

console.log("second smallest element is: ",findSecondSmallest(-1,-2,-3));


// question 5

function Triangle_Check(angle1, angle2, angle3){
    let result;
    if(angle1>90 || angle2>90 || angle3>90){
        result= "obtuse";
        return result;
    }
    else {
        result="acute";
        return result;
    }
}

console.log(Triangle_Check(60,50,20));