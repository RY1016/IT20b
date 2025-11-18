function legalAge(age){
    if (age >= 18 ){
        console.log("Adult");
    } else {
        console.log("Child!!!");
    }
}

//legalAge(17);

function computeGrade(grade){

    if (grade >= 94.5){
        console.log("1.00");
    } else if(grade >= 91.5){
        console.log("1.25");
    } else if(grade >= 89.5){
        console.log("1.5");
    } else if(grade >= 86.5){
        console.log("1.75");
    } else if(grade >= 84.5){
        console.log("2");
    } else {
        console.log("Not within the transmutation");
    }
}

//computeGrade(85)


function login(username,password){

    if(username === "cliffy"){
        
        if(password === 1234){
            console.log("welcome HAHAHAHA");
        } else {
            console.log("Invalid Credentials BWAHAHAHAHAHA");
        }   
    
    } else {
        console.log("Invalid ngih!");
    }
}

//login("cliffy",1234)

function ticketPrice(age){
        if (age < 18){
            if (age < 5){
                console.log("Ticket Free YEYEYEYEYEY!!!");
            } else {
                console.log("Ticket Child Prize naols");
            }
        } else {
            if (age >= 60){
                console.log("Ticket: for tiguls");
            } else {
                console.log("Ticket: for Batan-ons");
                
            }
        }
}

ticketPrice(5)
