function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let department = document.getElementById("department").value;

    if (name === "" || roll === "" || department === "") {
        alert("Please fill all details!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = name + " - " + roll + " - " + department;

    document.getElementById("studentList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("department").value = "";

}