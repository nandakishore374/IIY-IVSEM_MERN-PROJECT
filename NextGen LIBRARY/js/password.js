let adminPassword = localStorage.getItem("adminPassword") || "123456";

function togglePassword(){

let p = document.getElementById("password");

if(p){
if(p.type === "password"){
p.type = "text";
}
else{
p.type = "password";
}
}

}

function logout(){

localStorage.removeItem("user");
localStorage.removeItem("role");

window.location.href = "index.html";

}

function changePassword(){

let role = localStorage.getItem("role");

if(role !== "admin"){
alert("Only Admin Can Change Password");
return;
}

let oldPass = prompt("Enter Old Password");

if(oldPass !== adminPassword){

alert("Wrong Password");
return;

}

let newPass = prompt("Enter New Password");

if(newPass === "" || newPass === null){

alert("Password Cannot Be Empty");
return;

}

adminPassword = newPass;

localStorage.setItem("adminPassword", newPass);

alert("Password Changed Successfully");

}