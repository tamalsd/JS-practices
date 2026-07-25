document.getElementById("signupform").addEventListener("submit",function(event){
    event.preventDefault();
    validForm();
})

function validForm(){
    let hasErr= false

    const name= document.getElementById("fullname").value.trim();
    const email= document.getElementById("email").value
    const pass= document.getElementById("pass").value
    const conpass= document.getElementById("conpass").value
    const number= document.getElementById("number").value

    const nameErr= document.getElementById("nameErr");
    const emailErr= document.getElementById("emailErr")
    const passErr= document.getElementById("passErr")
    const conpassErr= document.getElementById("conpassErr")
    const numberErr= document.getElementById("numberErr")

    nameErr.innerHTML=""
    emailErr.innerHTML=""
    passErr.innerHTML =""
    conpassErr.innerHTML=""
    numberErr.innerHTML=""

    if (name ==""){
        nameErr.innerHTML="Name cannot be empty"
        hasErr= true
    }
    if(!email.includes("@")|| !email.includes(".")){
        emailErr.innerHTML="Enter a valid email"
        hasErr=true;
    }

    if(pass.length < 6){
        passErr.innerHTML="Pasword must be at least 6 characters"
        hasErr=true
    }
    if(conpass !==pass){
        conpassErr.innerHTML="Password do not match"
        hasErr=true
    }
    if(number==""){
        numberErr.innerHTML="number must contain only digits"
        hasErr=true;
    }

    if(hasErr== false){
        alert("Registartion Successful!")
    }





    
}