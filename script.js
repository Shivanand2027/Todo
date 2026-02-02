function newElement() {
    let input = document.getElementById("myInput").value;

    if (input === "") return;

    let li = document.createElement("li");
    li.appendChild(document.createTextNode(input + " "));

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(delBtn);

    document.getElementById("myUL").appendChild(li);
    document.getElementById("myInput").value = "";

}
