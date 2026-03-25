document.addEventListener("DOMContentLoaded",function(){

let user=localStorage.getItem("user");
let role=localStorage.getItem("role");

document.getElementById("userDisplay").innerText=user;

let menu=document.getElementById("menuList");

if(role==="admin"){

menu.innerHTML=`
<li onclick="showSection('dashboard')">Dashboard</li>
<li onclick="showSection('graph')">Graph</li>
<li onclick="showSection('issued')">Students Taking Books</li>
<li onclick="showSection('newStudents')">New Students</li>
<li onclick="showSection('requests')">Requests</li>
<li onclick="showSection('books')">Manage Books</li>
`;

loadStudents();
loadIssued();

}
else{

menu.innerHTML=`
<li onclick="showSection('search')">Topic Searching</li>
<li onclick="showSection('vacancy')">Books Vacancy</li>
<li onclick="showSection('taken')">Books Taken</li>
<li onclick="showSection('library')">Library Vacancy</li>
<li onclick="showSection('request')">Request Book</li>
`;

}

showSection("dashboard");

});

function showSection(id){

document.querySelectorAll(".section").forEach(function(s){

s.style.display="none";

});

document.getElementById(id).style.display="block";

}

function loadStudents(){

let students=JSON.parse(localStorage.getItem("students"))||[];

let html="";

students.forEach(function(s){

html+=`<tr><td>${s.user}</td></tr>`;

});

document.getElementById("studentTable").innerHTML=html;

document.getElementById("studentCount").innerText=students.length;

}

function loadAnalytics(){

let students = JSON.parse(localStorage.getItem("students")) || [];
let books = JSON.parse(localStorage.getItem("books")) || [];
let issued = JSON.parse(localStorage.getItem("issued")) || [];
let requests = JSON.parse(localStorage.getItem("requests")) || [];

let studentCount = document.getElementById("studentCount");
let bookCount = document.getElementById("bookCount");
let issuedCount = document.getElementById("issuedCount");
let requestCount = document.getElementById("requestCount");

if(studentCount) studentCount.innerText = students.length;
if(bookCount) bookCount.innerText = books.length;
if(issuedCount) issuedCount.innerText = issued.length;
if(requestCount) requestCount.innerText = requests.length;

}

document.addEventListener("DOMContentLoaded",function(){

let user=localStorage.getItem("user");
let role=localStorage.getItem("role");

document.getElementById("userDisplay").innerText=user;

loadStudents();
loadIssued();
loadAnalytics();

});

function loadVacancy(){

let books = JSON.parse(localStorage.getItem("books")) || [];
let issued = JSON.parse(localStorage.getItem("issued")) || [];

document.getElementById("totalBooks").innerText = books.length;

let available = books.length - issued.length;

document.getElementById("availableBooks").innerText = available;

}

loadVacancy();

function loadVacancy(){

let books = JSON.parse(localStorage.getItem("books")) || [];
let issued = JSON.parse(localStorage.getItem("issued")) || [];

document.getElementById("totalBooks").innerText = books.length;

let available = books.length - issued.length;

document.getElementById("availableBooks").innerText = available;

}

loadVacancy();
