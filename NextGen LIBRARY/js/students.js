function loadStudents(){

let students = JSON.parse(localStorage.getItem("students")) || [];

let html = "";

students.forEach(s => {

html += `
<div class="student-card">

<h3>${s.user}</h3>

<p>📱 ${s.mobile}</p>

</div>
`;

});

document.getElementById("studentCards").innerHTML = html;

}