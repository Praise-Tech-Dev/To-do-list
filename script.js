document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('[data-testid="test-todo-card"]');
    const toggle = document.querySelector('[data-testid="test-todo-complete-toggle"]')
    const statusIndicator = document.querySelector('[data-testid="test-todo-status"]')
    const timeRemainingEl = document.querySelector(
      '[data-testid="test-todo-time-remaining"]',
    );
    const editBtn = document.querySelector(
      '[data-testid="test-todo-edit-button"]',
    );
    const deleteBtn = document.querySelector(
      '[data-testid="test-todo-delete-button"]',
    );
    
    toggle.addEventListener('change', () => {
        if (toggle.checked) {
            card.classList.add('completed');
            statusIndicator.textContent = "Done";
        } else {
            card.classList.remove('completed');
            statusIndicator.textContent = "Pending";
        }
    });

    const targetDate = new Date("2026-04-20T18:00:00").getTime();

    function updateTimeRemaining() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        let hint = "";

        if (distance < 0) {
            const absDist = Math.abs(distance);
            const hours = Math.floor(absDist / (1000 * 60 * 60));
            const mins = Math.floor(absDist / (1000 * 60))
            if (hours < 1) {
                hint = `Overdue by ${mins} mins`;
            } 
            hint = `Overdue by ${hours} hours`;
        } else {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            if (days > 1) {
                hint = `Due in ${days} days`;
            } else if (days === 1) {
                hint = "Due tomorrow";
            } else {
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const mins = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60));
                hint = hours > 0 ? `Due in ${hours} hours` : `Due in ${mins}`;
            }
        }

        timeRemainingEl.textContent = hint;
    }


    updateTimeRemaining();
    setInterval(updateTimeRemaining, 30000);

    
    editBtn.onclick = () => console.log("edit clicked");
    deleteBtn.onclick = () => alert("Delete clicked");
})