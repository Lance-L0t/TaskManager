let taskTable = document.querySelector(".task-table");
let taskTitleBar = document.querySelector(".time");

let timeDetails = document.createElement("div");
setInterval(function () {
  let currentTime = new Date();
  timeDetails.textContent = currentTime.getSeconds();
  taskTitleBar.append(timeDetails);
}, 1000);
timeDetails.style.paddingLeft = "40px";
timeDetails.style.fontSize = "20px";

class task {
  constructor(taskName, completionTime, isComplete) {
    this.taskName = taskName;
    this.completionTime = completionTime;
    this.isComplete = isComplete;
  }

  askInput() {
    let taskRow = document.createElement("div");
    let tableCell = document.createElement("h3");
    let inputBox = document.createElement("input");
    inputBox.type = "text";
    
    //Container styling


    


    // Input box Style
    inputBox.style.padding = "10px";
    
    taskTable.append(taskRow);
    inputBox.autofocus = true;
    taskRow.append(inputBox);

    inputBox.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        this.taskName = inputBox.value;

        let taskPlaceholder = document.createElement("h3");
        taskPlaceholder.textContent = this.taskName;
        taskRow.append(taskPlaceholder);
        inputBox.remove();

        let timeInput = document.createElement("input");
        timeInput.type = "text";
        timeInput.style.padding = "10px";
        let timePlaceholder = document.createElement("h3");
        taskRow.append(timePlaceholder);
        timeInput.autofocus = true;
        timePlaceholder.append(timeInput);

        timeInput.addEventListener("keydown", function (event) {
          if (event.key === "Enter") {
            this.completionTime = Number(timeInput.value);
            timeInput.remove();
            timePlaceholder.textContent = this.completionTime;
          }
        });
      }
    });
  }
  getTaskInfo() {
    let storedTask = localStorage.setItem("taskStored", this.taskName);
    let storedTaskTime = localStorage.setItem(
      "storedTime",
      this.completionTime,
    );
  }

  taskStatus() {
    let currentTime = new Date();
  }
}

function createNewTask() {
  let newTask = new task();
  newTask.askInput();
}


