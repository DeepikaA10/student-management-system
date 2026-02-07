function addStudent() {
    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please fill all fields");
        return;
    }

    const li = document.createElement("li");
    li.textContent = name + " (Roll No: " + roll + ") ";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(deleteBtn);
    document.getElementById("studentList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
}
