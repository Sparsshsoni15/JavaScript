//Type node index.js in terminal to run the code

console.log("Hello, World!");

//if else statement
let age = 20; 
if(age>18){
    console.log("Eligible to vote");
}else{
    console.log("Not eligible to vote");
}
//nested if else
graduate=true;
branch="ELCE";
if(graduate===graduate && branch==="ELCE"){
    console.log("Eligible for Masters")
}
else{
    console.log("Not eligible for Masters")
}

//for loop
for(let i=0;i<=3;i++){
    let row=""
    for(let j=0;j<=i;j++){
        row+="* "
    }
    console.log(row);
    }

//function
function greet(){
    console.log("Hello");
}
greet();

//Arrow function
const isVote = (age) =>{
    if(age>=18){
        console.log("Eligible to vote");
    }else{
        console.log("Not eligible to vote");
    }
}
isVote(15);