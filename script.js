function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value;
  const input1=document.getElementById("timeinput");
  const timeinputt=input1.value;

  if (taskText === "") {
    alert("enter a task");return;
}
  if (timeinputt === "")  {alert("enter a time"); return;}
  
  const li = document.createElement("li");
 
  li.textContent = `${taskText} ⏰ ${timeinputt}`;

  li.onclick = () => li.classList.toggle("completed");
  document.getElementById("taskList").appendChild(li);

  input.value = "";input1.value=" ";
}
