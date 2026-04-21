// TASK MANAGER


// Menu displayed to the user (template literal for line breaks)
const menu = `TASK MANAGER


What would you like to do (Please enter one of the options below):
"TASKS" - Display All Tasks
"NEW" - Add A New Task
"REMOVE" - Remove A Task
"CLOSE" - Close The Task Manager
`;


// Array for storing tasks
const tasks = [
  `Charge MacBook`,
  `Master JavaScript`
];


// For displaying tasks to the user
let showTasks = ``;


// For storing the value of a new task
let newTask;
alert(tasks[3])

// For storing the number of the task to be removed
let num;


// For storing the value of the removed task
let removed;


// Displays the menu and captures user input
let userInput = prompt(menu);
//b1
userInput = userInput.toUpperCase();

// Loop: keeps showing the menu until the user types "CLOSE"
while (userInput !== `CLOSE`) {


  // YOUR CODE GOES HERE (between the braces of the while loop)
  //tasks
    if (userInput === `TASKS`) {
      //check for tasks
      if (tasks.length > 0){
        for (let i = 1; i <= tasks.length; i++){
            showTasks += i + ". "+tasks[i-1] + "\n";
        }
        alert("Your Tasks\n\n" + showTasks);
        showTasks = ""; 
      }
      //no tasks
      else{
        alert("No tasks detected");
      }
    }

    //new task
    else if (userInput === `NEW`){
        newTask = prompt("What task would you like to add?");
        tasks.push(newTask);
        alert("Your new task: " + tasks[tasks.length -1]);
    }
    //remove task
    else if (userInput === `REMOVE`){
      // check if task isnt empty
      if (tasks.length > 0){
              for (let i = 1; i <= tasks.length; i++){
            showTasks += i + ". "+tasks[i-1] + "\n";
        }
        num = prompt("Your Tasks\n\n" + showTasks +"\n Which one would you like to remove?");
        showTasks = ""; 

        //check if num is valid
        if(tasks[num-1] == undefined || parseInt(num) < 0){
          alert("Not a valid choice");
        }
        else{
        num = parseInt(num);
        removed = tasks.splice(num - 1, num);
        alert("Task removed: " + removed);
        }
      }
      // nothing to remove
      else{
        alert("No tasks to remove");
      }
    }
    // wrong choice
    else{
      alert("Invalid menu choice");
    }
  // Show the menu again after each action
  userInput = prompt(menu);
  userInput = userInput.toUpperCase();
}


// User has exited the program
alert(`Thank you for using the Task Manager`);
