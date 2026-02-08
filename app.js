let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let marks = document.getElementById("marks").value;

    if (name === "" || age === "" || marks === "") {
        alert("Please fill all fields");
        return;
    }

    let result = getResult(marks);

    students.push({ name, age, marks, result });
    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("marks").value = "";
}

function getResult(marks) {
    if (marks >= 80) return "Distinction";
    if (marks >= 60) return "Pass";
    if (marks >= 40) return "Average";
    return "Fail";
}

function displayStudents() {
    let body = document.getElementById("tableBody");
    body.innerHTML = "";

    students.forEach((s, index) => {
        let row = `
        <tr>
            <td>${s.name}</td>
            <td>${s.age}</td>
            <td>${s.marks}</td>
            <td><span class="badge ${s.result.toLowerCase()}">${s.result}</span></td>
            <td>
                <button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
                <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
        body.innerHTML += row;
    });

    document.getElementById("total").innerText = students.length;
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

function editStudent(index) {
    let s = students[index];
    document.getElementById("name").value = s.name;
    document.getElementById("age").value = s.age;
    document.getElementById("marks").value = s.marks;

    students.splice(index, 1);
    displayStudents();
}
