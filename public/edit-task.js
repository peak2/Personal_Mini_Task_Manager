
// const API_URL = 'http://127.0.0.1:5022/api/v1/tasks';
const API_URL = '/api/v1/tasks';

// Form elements.
const taskIDDOM = document.querySelector('.task-edit-id');
const taskNameDOM = document.querySelector('.task-edit-name');
const taskDescriptionDOM = document.querySelector('.task-edit-description');
const taskPriorityDOM = document.querySelector('.task-edit-priority');
const taskDueDateDOM = document.querySelector('.task-edit-due-date');
const taskCompletedDOM = document.querySelector('.task-edit-completed');

const editFormDOM = document.querySelector('.single-task-form');
const editBtnDOM = document.querySelector('.task-edit-btn');
const formAlertDOM = document.querySelector('.form-alert');

// Get the task ID from the URL.
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

let taskLoaded = false;

// Display form messages.
const showFormAlert = (message, type) => {
  formAlertDOM.style.display = 'block';
  formAlertDOM.textContent = message;

  formAlertDOM.classList.remove('text-success', 'text-danger');
  formAlertDOM.classList.add(
    type === 'success' ? 'text-success' : 'text-danger'
  );
};

// Convert a stored date into the format required by an HTML date input.
const formatDateForInput = (date) => {
  if (!date) {
    return '';
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return '';
  }

  return parsedDate.toISOString().split('T')[0];
};

// Load task data into the form.
const populateTaskForm = (task) => {
  taskIDDOM.textContent = task._id;
  taskNameDOM.value = task.name || '';
  taskDescriptionDOM.value = task.description || '';
  taskPriorityDOM.value = task.priority || 'medium';
  taskDueDateDOM.value = formatDateForInput(task.dueDate);
  taskCompletedDOM.checked = Boolean(task.completed);
};

// Load one task into the edit form.
const showTask = async () => {
  if (!id) {
    showFormAlert('Task ID is missing from the URL.', 'error');
    editBtnDOM.disabled = true;
    return;
  }

  // Prevent editing before the task has loaded.
  editBtnDOM.disabled = true;
  editBtnDOM.textContent = 'Loading task...';

  try {
    const {
      data: { task },
    } = await axios.get(`${API_URL}/get-task/${encodeURIComponent(id)}`);

    populateTaskForm(task);

    taskLoaded = true;

  } catch (error) {
    console.error('Error retrieving task:', error);

    const message =
      error.response?.data?.message ||
      'Unable to retrieve this task. Please try again.';

    showFormAlert(message, 'error');

  } finally {
    editBtnDOM.textContent = 'Edit';

    // Enable editing only if retrieval succeeded.
    editBtnDOM.disabled = !taskLoaded;
  }
};

// Load the task when the page opens.
showTask();

// Update the task.
editFormDOM.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Do not submit until the task has loaded successfully.
  if (!taskLoaded) {
    showFormAlert('Please wait for the task to load.', 'error');
    return;
  }

  const taskData = {
    name: taskNameDOM.value.trim(),
    description: taskDescriptionDOM.value.trim(),
    priority: taskPriorityDOM.value,
    dueDate: taskDueDateDOM.value || null,
    completed: taskCompletedDOM.checked,
  };

  editBtnDOM.textContent = 'Loading...';
  editBtnDOM.disabled = true;

  try {
    const {
      data: { task },
    } = await axios.patch(
      `${API_URL}/update-task/${encodeURIComponent(id)}`,
      taskData
    );

    // Refresh the form with the updated task.
    populateTaskForm(task);

    showFormAlert('Success! Task updated.', 'success');

  } catch (error) {
    console.error('Error updating task:', error);

    const message =
      error.response?.data?.message ||
      'Unable to update task. Please try again.';

    showFormAlert(message, 'error');

  } finally {
    editBtnDOM.textContent = 'Edit';
    editBtnDOM.disabled = !taskLoaded;
  }
});

// Return to homepage without keeping the edit page in browser history.
const backLinkDOM = document.querySelector('.back-link');

backLinkDOM.addEventListener('click', (e) => {
  e.preventDefault();
  window.location.replace('./index.html');
});