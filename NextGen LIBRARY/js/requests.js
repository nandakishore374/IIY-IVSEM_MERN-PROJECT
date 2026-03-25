function sendBookRequest(){

let book=document.getElementById("requestBookInput").value;

let student=localStorage.getItem("user");

let requests=JSON.parse(localStorage.getItem("requests"))||[];

requests.push({
student:student,
book:book
});

localStorage.setItem("requests",JSON.stringify(requests));

document.getElementById("requestStatus").innerText="Request Sent";

}

function addBook(){

let book=document.getElementById("bookName").value;

let books=JSON.parse(localStorage.getItem("books"))||[];

books.push(book);

localStorage.setItem("books",JSON.stringify(books));

loadBooks();

}
function loadBooks(){

let books = JSON.parse(localStorage.getItem("books")) || [];

let html = "";

books.forEach(function(book,index){

html += `
<li>
${book}
<button onclick="deleteBook(${index})">Delete</button>
</li>
`;

});

document.getElementById("bookList").innerHTML = html;

}

function issueBook(){

let student=document.getElementById("issueStudent").value;

let book=document.getElementById("issueBook").value;

let issued=JSON.parse(localStorage.getItem("issued"))||[];

issued.push({
student:student,
book:book
});

localStorage.setItem("issued",JSON.stringify(issued));

loadIssued();

}

function loadIssued(){

let issued=JSON.parse(localStorage.getItem("issued"))||[];

let html="";

issued.forEach(function(i,index){

html+=`
<tr>
<td>${i.student}</td>
<td>${i.book}</td>
<td><button onclick="returnBook(${index})">Return</button></td>
</tr>
`;

});

document.getElementById("issuedTable").innerHTML=html;

}

function returnBook(index){

let issued=JSON.parse(localStorage.getItem("issued"))||[];

issued.splice(index,1);

localStorage.setItem("issued",JSON.stringify(issued));

loadIssued();

}

loadBooks();
loadIssued();

function loadVacancyBooks(){

let books = JSON.parse(localStorage.getItem("books")) || [];

let issued = JSON.parse(localStorage.getItem("issued")) || [];

let issuedNames = issued.map(function(i){
return i.book;
});

let vacancy = books.filter(function(b){
return !issuedNames.includes(b);
});

let html="";

vacancy.forEach(function(book){

html += `<li>${book}</li>`;

});

let list = document.getElementById("vacancyList");

if(list){
list.innerHTML = html;
}

}
function deleteBook(index){

let books = JSON.parse(localStorage.getItem("books")) || [];

books.splice(index,1);

localStorage.setItem("books",JSON.stringify(books));

loadBooks();

}

function loadTakenBooks(){

let issued = JSON.parse(localStorage.getItem("issued")) || [];

let user = localStorage.getItem("user");

let html="";

issued.forEach(function(i){

if(i.student === user){

html += `<li>${i.book}</li>`;

}

});

let taken = document.getElementById("takenBooks");

if(taken){
taken.innerHTML = html || "<li>None</li>";
}

}
function loadRequests(){

let requests = JSON.parse(localStorage.getItem("requests")) || [];

let html = "";

requests.forEach(function(r){

html += `
<tr>
<td>${r.student}</td>
<td>${r.book}</td>
</tr>
`;

});

let table = document.getElementById("requestTable");

if(table){
table.innerHTML = html;
}

}
document.addEventListener("DOMContentLoaded",function(){

loadBooks();
loadIssued();
loadVacancyBooks();
loadTakenBooks();
loadRequests();

});