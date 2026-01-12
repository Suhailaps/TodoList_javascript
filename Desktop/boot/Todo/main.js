        document.addEventListener('DOMContentLoaded', () => {
            // Get references to the DOM elements we need to interact with
            const taskInput = document.getElementById('task-input');
            const addTaskBtn = document.getElementById('add-task-btn');
            const todoList = document.getElementById('todo-list');

            /**
             * Creates a new list item for a to-do task.
             * @param {string} taskText The text of the to-do task.
             */
            const createTodoItem = (taskText) => {
                // Create the main list item element
                const li = document.createElement('li');
                // Updated class to use custom CSS class
                li.className = 'todo-item';
                
                // Create a span for the task text
                const taskSpan = document.createElement('span');
                taskSpan.textContent = taskText;
                // Updated class to use custom CSS class
                taskSpan.className = 'task-text';

                const editBtn = document.createElement('button');
                editBtn.textContent = 'Edit';
                // Updated class to use custom CSS class
                editBtn.className = 'edit-btn';

                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Delete';
                // Updated class to use custom CSS class
                deleteBtn.className = 'delete-btn';
                
                // Add event listener to the delete button to remove the item
                deleteBtn.addEventListener('click', (event) => {
                    event.stopPropagation();
                    li.remove();
                });

                // Append the task text and the buttons to the list item
                li.appendChild(taskSpan);
                
                // Add a div for buttons to group them together and style
                const buttonGroup = document.createElement('div');
                buttonGroup.className = 'button-group';
                buttonGroup.appendChild(editBtn);
                buttonGroup.appendChild(deleteBtn);
                li.appendChild(buttonGroup);

                // Add an event listener to the list item to toggle the 'completed' class
                li.addEventListener('click', () => {
                    li.classList.toggle('completed');
                });
                
                // The editing logic is now tied to the new 'editBtn' click event
                editBtn.addEventListener('click', (event) => {
                    event.stopPropagation(); 
                    
                    const editInput = document.createElement('input');
                    editInput.type = 'text';
                    editInput.value = taskSpan.textContent;
                    // Updated class to use custom CSS class
                    editInput.className = 'edit-input';

                    li.replaceChild(editInput, taskSpan);
                    editInput.focus();

                    /**
                     * Saves the new task text and reverts the element back to a span.
                     */
                    const saveEdit = () => {
                        const newText = editInput.value.trim();
                        if (newText !== '') {
                            taskSpan.textContent = newText;
                        }
                        li.replaceChild(taskSpan, editInput);
                    };

                    editInput.addEventListener('keypress', (event) => {
                        if (event.key === 'Enter') {
                            saveEdit();
                        }
                    });

                    editInput.addEventListener('blur', saveEdit);
                });
                
                todoList.appendChild(li);
            };

            /**
             * Handles the addition of a new task.
             */
            const addTask = () => {
                const taskText = taskInput.value.trim();
                
                if (taskText !== '') {
                    createTodoItem(taskText);
                    taskInput.value = '';
                }
            };

            // Event listener for the 'Add' button click
            addTaskBtn.addEventListener('click', addTask);

            // Event listener for the 'Enter' key press in the input field
            taskInput.addEventListener('keypress', (event) => {
                if (event.key === 'Enter') {
                    addTask();
                }
            });
        });
