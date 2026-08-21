// loops


for(let i=0;i<=10; i++){
 console.log("hi",i);
}
 


for(let  i = 1; i <= 100; i=i + 2){
    console.log("hello", i);

}

let j=2;

while(j<=10){
     console.log(j)
j=j+2;
}
   

let i = 1;

while(i < 100){
console.log("ji")
i=i+2
}

let fullname = prompt("enter your name");
console.log("name")

while(fullname.length<3){
    fullname=prompt("enter your correct name");


    //////arrays
}
let usernames = ["ahmad", "ali", "zainab", "rameen", "usman"];

console.log(usernames);
console.log(usernames[2]);
console.log(usernames.length);

// END
usernames.push("dua");
usernames.push("nazal");
usernames.push("mobile");

// START
usernames.unshift("laptop");
usernames.unshift("ahmad");

//start REMOVED
usernames.shift();
//end REMOVED
usernames.pop();


console.log(usernames)

// thees are the arrays

const age=[12, 13, 14, 15, 16, 17, 18, 19, 20,];

for (let i = 0; i < age.length; i++){
    console.log("age"[i]);

}

let greet=() => {
    console.log(`greets`);
}
greet();

function pageStack(fun1){
    fun1();
}
pageStack(() =>{
    console.log(`this is a arrow function`);

});
  age.Map((ag) => {
    console.log(ag * 5);
})
let refinedAge = age.Map((ag) => {
    return ag + 10;

console.log("refinedAges");

});
let eligibleAges = age. filter((ag) => {
    if( age => 18){
        return age;
    }
})
console.log("eligibleAges");
console.log("age");
// maping