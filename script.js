let todoState = {
  title: "Finish HNG Stage 0 Task",
  description:
    "Build accessible todo card with proper semantics and responsiveness",
  status: "Pending",
  priority: "High",
  dueDate: "2026-04-20T18:00:00",
  isEditing: false,
  isExpanded: false,
};

document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector('[data-testid="test-todo-card"]');
  const displayMode = document.getElementById('display-mode');
  const toggle = document.querySelector(
    '[data-testid="test-todo-complete-toggle"]',
  );
  const priorityBadge = document.querySelector('[data-testid="test-todo-priority"]');
  const statusIndicator = document.querySelector(
    '[data-testid="test-todo-status"]',
  );
  const statusControl = document.querySelector(
    '[data-testid="test-todo-status-control"]',
  );
  const timeRemainingEl = document.querySelector(
    '[data-testid="test-todo-time-remaining"]',
  );

  const editBtn = document.querySelector(
    '[data-testid="test-todo-edit-button"]',
  );
  const deleteBtn = document.querySelector(
    '[data-testid="test-todo-delete-button"]',
  );

  const editForm = document.querySelector(
    '[data-testid="test-todo-edit-form"]',
  );

  const expandBtn = document.querySelector(
    '[data-testid="test-todo-expand-toggle"]');
  
  const descContainer = document.querySelector(
    '[data-testid="test-todo-collapsible-section"]'); 
    
  // inputs for edit form 
  const titleInput = document.querySelector(
    '[data-testid="test-todo-edit-title-input"]',
  );

  const descInput = document.querySelector(
    '[data-testid="test-todo-edit-description-input"]');

  const priorityInput = document.querySelector(
    '[data-testid="test-todo-edit-priority-select"]',
  );

  const dateInput = document.querySelector(
    '[data-testid="test-todo-edit-due-date-input"]');

  const saveBtn = document.querySelector(
    '[data-testid="test-todo-save-button"]'
  );

  const cancelBtn = document.querySelector(
    '[data-testid="test-todo-cancel-button"]');

  // status badge event listener
  toggle.addEventListener("change", () => {
    todoState.status = toggle.checked ? "Done" : "Pending";
    render();
  });

  // dropdown for statusControl 
  statusControl.addEventListener("change", (e) => {
    todoState.status = e.target.value;
    render();
  });

  // edit (Set edit to be true  then we change to the edited values)
  editBtn.addEventListener("click", () => {
    todoState.isEditing = true;

    // set data to the edited values
    titleInput.value = todoState.title;
    descInput.value = todoState.description;
    priorityInput.value = todoState.priority;
    dateInput.value = todoState.dueDate;

    render();
  });
  
  // save the edited values
  saveBtn.addEventListener("click", () => {
    todoState.title = titleInput.value;
    todoState.description = descInput.value;
    todoState.priority = priorityInput.value;
    todoState.dueDate = dateInput.value;
    todoState.isEditing = false;
    render();
  })

  // if user decides to cancel 
  cancelBtn.addEventListener("click", () => {
    todoState.isEditing = false;
    render();
  });

  expandBtn.addEventListener("click", () => {
    todoState.isExpanded = !todoState.isExpanded;
    render();
  });

  deleteBtn.addEventListener("click", () => {
    const confirmBox = document.createElement('div');
      confirmBox.style.cssText = "position:fixed; top:20px; left:50%; transform:translateX(-50%); background:white; padding:15px; border-radius:10px; box-shadow:0 5px 15px rgba(0,0,0,0.2); z-index:100; font-weight:bold;";
      confirmBox.innerHTML = "Are you sure you want to delete? <button id='conf-yes' style='color:red'>Yes</button> <button id='conf-no'>No</button>";
      document.body.appendChild(confirmBox);
      
      document.getElementById('conf-yes').onclick = () => {
          card.style.opacity = "0";
          card.style.transform = "scale(0.9)";
          setTimeout(() => card.remove(), 300);
          confirmBox.remove();
      };
      document.getElementById('conf-no').onclick = () => confirmBox.remove();
  });

  // logic for time 

  function updateTimeRemaining() {

    if (todoState.status === "Done") {
      timeRemainingEl.textContent = "Task Completed";
      timeRemainingEl.className = "";
      return;
    }
    const now = new Date();
    const targetDate = new Date(todoState.dueDate);
    const diff = targetDate - now;

    // let hint = "";

    if (isNaN(targetDate)) {
      timeRemainingEl.textContent = "Invalid date";
      return;
    }
    if (diff < 0) {
      const absDiff = Math.abs(diff);
      const hours = Math.floor(absDiff / (1000 * 60 * 60));
      // const mins = Math.floor(absDiff / (1000 * 60));
      
      // if (hint = hours > 0){
      //   timeRemainingEl.textContent = `Overdue by ${hours} hours` ;
      //   timeRemainingEl.classList.add('urgent');
      // }

      timeRemainingEl.textContent = `Overdue by ${hours} hours` ;
      timeRemainingEl.classList.add('urgent');
        
    } else {
      timeRemainingEl.classList.remove('urgent');
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      if (days > 0) {
        timeRemainingEl.textContent = `Due in ${days}d ${hours}h`;
      } else if (hours > 0) {
          timeRemainingEl.textContent = `Due in ${hours} hours`;
      } else {
        const mins = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60));
        timeRemainingEl.textContent = `Due in ${mins} mins`;
      }
    }

  }

  // updateTimeRemaining();
  // setInterval(updateTimeRemaining, 30000);

  function render() {
    displayMode.hidden = todoState.isEditing;
    editForm.hidden = !todoState.isEditing;

    document.querySelector('[data-testid="test-todo-title"]').textContent =
      todoState.title;

    document.querySelector('[data-testid="test-todo-description"]').textContent =
      todoState.description;

    statusIndicator.textContent = todoState.status;
    statusControl.value = todoState.status;

    toggle.checked = todoState.status === "Done";
    card.classList.toggle("completed", todoState.status === "Done");

    descContainer.style.maxHeight = todoState.isExpanded ? "none" : "60px";
    expandBtn.setAttribute("aria-expanded", todoState.isExpanded);
    expandBtn.textContent = todoState.isExpanded ? "Show less" : "Show more";

    updateTimeRemaining();
    }

    window.onload = () => {
      render();
      setInterval(updateTimeRemaining, 60000);
    }

});





// function exitEditMode() {
//   todoState.isEditing = false;
//   render();
// }



