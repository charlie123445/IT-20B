function legalage(age) {

    if (age >= 18) {
        console.log ("you are an adult");
    } else {
        console.log ("you are not an adult");
    }
}


legalage(69);

function computergrade(grade) {
    if (grade >= 94.5) {
        console.log("1");
    } else if (grade >= 91.5) {
        console.log("1.25");
    } else if (grade >= 89.5) {
        console.log("1.5");
    } else if (grade >= 86.5) {
        console.log("1.75");
    } else if (grade >= 84.5) {
        console.log("2");
    } else {
        console.log("Not within the transmutation");
    }
} 

computergrade(87);

function login(username, password) {
    if (username === "charlie") {
        if (password === "1234") {
           console.log("Welcome User"); 
        } else {
           console.log("Invalid Login Credentials");
        }
    } else {
        console.log("invalid user");
    }
}    

login("charlie", "1234");

function ticketprice(age) {
    if (age < 18 ){
        if (age < 5 ){
            console.log("ticket free");
        }else{
            console.log("ticket:child price");

        }
    }else{
        if (age >= 60){
          console.log("ticket:seniors discount");
       }else{
         console.log("ticket:Adult price")
       }   
    } 
    
}

ticketprice(70);

