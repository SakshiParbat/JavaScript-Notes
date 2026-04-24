//if else _ else if
//switch case
//early return

//1> if else _ else if
//ex: 1>

if(18!==14){
    console.log(true);
}else{
    console.log(false);
}//output:true

//ex: 2>
function getVal(val){
    if(val < 100) return "D";
    else if(val < 75) return "C";
    else if(val < 50)return "B";
    else return "A";
}
console.log(getVal(65)); //output:D

//2> switch case
//ex: 1>

let day = 3;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2: 
        console.log("Tuesday");
        break;
    case 3: 
        console.log("Wednesday");
        break;
    case 4: 
        console.log("Thursday");
        break;
    case 5: 
        console.log("Friday");
        break;
    case 6: 
        console.log("Saturday");
        break;
    case 7: 
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day");
        console.log("Please enter day between 1 to 7");
        break;
        
}
//output: Wednesday

//ex: 2>

switch(30){
    case 10: 
        console.log("10:The problem of switch case");
        break;
    case 15: 
        console.log("15:The switch case statement it is control flow statement");
        break;
    case 20: 
        console.log("20:The switch statement evaluates an expression once");
        break;
    case 30: 
        console.log("30: The value of expression is compared with the values of each case");
        break;
    default: 
        console.log("No Match Found");
        break;

}


//practice question
//write a function getGrade(score)that: 
// . Take a student's marks(0 to 100)
//. Return the greade based on this logic: 
//90-100:A++
//80-89:A
//70-79:B
//60-69:C
//35-59:D 
//0-34:Fail
//Anythig else / Invalid Marks.

function getGrade(score){
    if(score >=90 && score <=100){
        return "A++";
    }
    else if(score >=80 && score <=89){
        return "A";
    }
    else if(score >= 70 && score <= 79){
        return "B";
    }
    else if(score >= 60 && score <= 69){
        return "C";
    }
    else if(score >= 35 && score <= 59){
        return "D";
    }
    else if (score >=0 && score <= 34){
        return "Fail";
    }
    else{
        return "Invalid Marks";
    }
}

console.log(getGrade(100));
console.log(getGrade(85));
console.log(getGrade(75));
console.log(getGrade(65));
console.log(getGrade(50));
console.log(getGrade(20));
console.log(getGrade(32));
console.log(getGrade(150));


//Quetion
//Rock Paper Scissor Game
 function rps(user, computer){
    if (user === computer){
        return "Draw";
    }
    else if(user === "rock" && computer === "scissor"){
        return "User wins";
    }
    else if(user === "paper" && computer === "rock"){
        return "User wins";
    }
    else if (user === "scissor" && computer === "paper"){
        return "User wins";
    }
    else{
        return "Computer wins";
    }
 }
 console.log(rps("rock", "scissor"));
 console.log(rps("paper", "rock"));
 console.log(rps("scissor", "paper"));
 console.log(rps("rock", "rock"));









































































































































