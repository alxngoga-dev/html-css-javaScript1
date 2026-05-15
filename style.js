
    let students = [];

    function calculateGrade(marks){

        if(marks >= 80 && marks <= 100){
            return "A";
        }

        else if(marks >= 70){
            return "B";
        }

        else if(marks >= 60){
            return "C";
        }

        else if(marks >= 50){
            return "D";
        }

        else{
            return "F";
        }
    }

    function checkStatus(marks){

        if(marks >= 50){
            return "Pass";
        }

        else{
            return "Fail";
        }
    }

    function addStudent(){

        let name = document.getElementById("name").value;
        let course = document.getElementById("course").value;
        let marks = Number(document.getElementById("marks").value);

        if(name === "" || course === "" || marks === ""){
            alert("Please fill all fields");
            return;
        }

        let student = {
            name:name,
            course:course,
            marks:marks,
            grade:calculateGrade(marks),
            status:checkStatus(marks)
        }
        students.push(student);

        displayResults();

        // CLEAR INPUTS
        document.getElementById("name").value = "";
        document.getElementById("course").value = "";
        document.getElementById("marks").value = "";
    }

    function displayResults(){

        let tableBody = document.getElementById("resultBody");

        tableBody.innerHTML = "";

        // LOOP
        students.forEach(function(student){

            let row = `
                <tr>
                    <td>${student.name}</td>
                    <td>${student.course}</td>
                    <td>${student.marks}</td>
                    <td>${student.grade}</td>
                    <td class="${student.status === 'Pass' ? 'pass' : 'fail'}">
                        ${student.status}
                    </td>
                </tr>
            `;

            tableBody.innerHTML += row;
        });
    }