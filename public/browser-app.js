
// const API_URL = 'http://127.0.0.1:5022/api/v1/tasks';
const API_URL = '/api/v1/tasks';

const tasksDOM = document.querySelector('.tasks');
const loadingDOM = document.querySelector('.loading-text');
const formDOM = document.querySelector('.task-form');
const taskInputDOM = document.querySelector('.task-input');
const descriptionInputDOM = document.querySelector('.description-input');
const priorityInputDOM = document.querySelector('.priority-input');
const dueDateInputDOM = document.querySelector('.due-date-input');
const formAlertDOM = document.querySelector('.form-alert');

// Escape user-provided text before inserting it into HTML.
const escapeHTML = (value = '') => {
  return String(value).replace(/[&<>"']/g, (character) => {
    const characters = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return characters[character];
  });
};

// Format due dates for display.
const formatDueDate = (date) => {
  if (!date) {
    return 'No due date';
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Invalid date';
  }

  return parsedDate.toLocaleDateString();
};

// Display all tasks.
const showTasks = async () => {
  loadingDOM.style.visibility = 'visible';

  try {
    const {
      data: { tasks },
    } = await axios.get(API_URL);

    if (tasks.length < 1) {
      tasksDOM.innerHTML =
        '<h5 class="empty-list">No tasks in your list</h5>';
      return;
    }

    const allTasks = tasks
      .map((task) => {
        const {
          completed,
          _id: taskID,
          name,
          description,
          priority,
          dueDate,
        } = task;

        const taskClass = completed ? 'task-completed' : '';
        const priorityValue = priority || 'medium';

        return `
          <div class="single-task ${taskClass}">
            <div class="task-info">
              <h5>
                <span>
                  <i class="far fa-check-circle"></i>
                </span>
                ${escapeHTML(name)}
              </h5>

              ${
                description
                  ? `<p class="task-description">${escapeHTML(description)}</p>`
                  : ''
              }

              <div class="task-meta">
                <span class="task-priority priority-${escapeHTML(priorityValue)}">
                  Priority: ${escapeHTML(priorityValue)}
                </span>

                <span class="task-due-date">
                  Due: ${escapeHTML(formatDueDate(dueDate))}
                </span>
              </div>
            </div>

            <div class="task-links">
              <!-- edit link -->
              <a href="task.html?id=${encodeURIComponent(taskID)}" class="edit-link">
                <i class="fas fa-edit"></i>
              </a>

              <!-- delete button -->
              <button
                type="button"
                class="delete-btn"
                data-id="${escapeHTML(taskID)}"
              >
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    tasksDOM.innerHTML = allTasks;

  } catch (error) {
    console.error('Error retrieving tasks:', error);

    tasksDOM.innerHTML =
      '<h5 class="empty-list">There was an error retrieving your tasks. Please try again.</h5>';

  } finally {
    loadingDOM.style.visibility = 'hidden';
  }
};

// Load tasks when the page opens.
showTasks();

// Delete a task.
tasksDOM.addEventListener('click', async (e) => {
  const deleteButton = e.target.closest('.delete-btn');

  if (!deleteButton) {
    return;
  }

  const id = deleteButton.dataset.id;

  loadingDOM.style.visibility = 'visible';

  try {
    await axios.delete(`${API_URL}/delete-task/${id}`);
    await showTasks();

  } catch (error) {
    console.error('Error deleting task:', error);
    alert('Unable to delete task. Please try again.');

  } finally {
    loadingDOM.style.visibility = 'hidden';
  }
});

// Display form messages.
const showFormAlert = (message, type) => {
  formAlertDOM.style.display = 'block';
  formAlertDOM.textContent = message;

  formAlertDOM.classList.remove('text-success', 'text-danger');
  formAlertDOM.classList.add(
    type === 'success' ? 'text-success' : 'text-danger'
  );

  setTimeout(() => {
    formAlertDOM.style.display = 'none';
    formAlertDOM.classList.remove('text-success', 'text-danger');
  }, 3000);
};

// Create a task.
formDOM.addEventListener('submit', async (e) => {
  e.preventDefault();

  const taskData = {
    name: taskInputDOM.value.trim(),
    description: descriptionInputDOM.value.trim(),
    priority: priorityInputDOM.value,
    dueDate: dueDateInputDOM.value || null,
  };

  try {
    await axios.post(`${API_URL}/create-task`, taskData);

    formDOM.reset();

    // Restore the default priority after resetting the form.
    priorityInputDOM.value = 'medium';

    await showTasks();

    showFormAlert('Success! Task added.', 'success');

  } catch (error) {
    console.error('Error creating task:', error);

    const message =
      error.response?.data?.message ||
      'Unable to create task. Please try again.';

    showFormAlert(message, 'error');
  }
});
