let selectedRole="admin";
let adminPassword="123456";

function selectRole(role){

selectedRole=role;

let signupLink=document.getElementById("signupLink");

if(role==="student"){
signupLink.style.display="block";
}
else{
signupLink.style.display="none";
}

}

function login(){

let username=document.getElementById("username").value;
let password=document.getElementById("password").value;

if(selectedRole==="admin"){

if(username==="PRAVALIKA" && password===adminPassword){

localStorage.setItem("user",username);
localStorage.setItem("role","admin");

window.location="dashboard.html";

}
else{

alert("Admin Login Incorrect");

}

}

else{

let students=JSON.parse(localStorage.getItem("students"))||[];

let valid=false;

students.forEach(function(s){

if(s.user===username && s.pass===password){

valid=true;

}

});

if(valid){

localStorage.setItem("user",username);
localStorage.setItem("role","student");

window.location="dashboard.html";

}
else{

alert("Student Login Incorrect");

}

}

}

function registerStudent(){

let user=document.getElementById("newUser").value;
let pass=document.getElementById("newPass").value;
let mobile=document.getElementById("mobile").value;

if(user==""||pass==""||mobile==""){
alert("Fill all fields");
return;
}

let students=JSON.parse(localStorage.getItem("students"))||[];

students.push({
user:user,
pass:pass,
mobile:mobile
});

localStorage.setItem("students",JSON.stringify(students));

alert("Student Registered");

showLogin();

}

function showSignup(){

document.getElementById("loginForm").style.display="none";
document.getElementById("signupForm").style.display="block";

}

function showLogin(){

document.getElementById("signupForm").style.display="none";
document.getElementById("loginForm").style.display="block";

}

