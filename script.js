document.addEventListener('DOMContentLoaded', function () {
    const inputEl = document.getElementById('input-el');
    const submitBtn = document.getElementById('submit');
    const list = document.getElementById('list');
    const emptyState = document.querySelector('.empty-state');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    renderTodos();
    submitBtn.addEventListener('click', addTodo);
    inputEl.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    function addTodo() {
        const todoText = inputEl.value.trim();

        if (todoText === '') {
            inputEl.style.animation = 'shake 0.5s';
            setTimeout(() => {
                inputEl.style.animation = '';
            }, 500);
            return;
        }

        const todo = {
            id: Date.now(),
            text: todoText,
            completed: false
        };

        todos.push(todo);

        saveTodos();

        inputEl.value = '';

        renderTodos();
    }

    function renderTodos() {
        list.innerHTML = '';

        if (todos.length === 0) {
            emptyState.classList.remove('hidden');
            list.appendChild(emptyState);
            return;
        }

        emptyState.classList.add('hidden');

        todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = 'todo-item';
            li.dataset.id = todo.id;

            if (todo.completed) {
                li.classList.add('completed');
            }

            li.innerHTML = `
                        <div class="checkbox ${todo.completed ? 'checked' : ''}"></div>
                        <span class="todo-text">${todo.text}</span>
                        <button class="delete-btn">Delete</button>
                    `;

            list.appendChild(li);

            const checkbox = li.querySelector('.checkbox');
            const deleteBtn = li.querySelector('.delete-btn');

            checkbox.addEventListener('click', function () {
                toggleTodo(todo.id);
            });

            deleteBtn.addEventListener('click', function () {
                deleteTodo(todo.id);
            });
        });
    }

    function toggleTodo(id) {
        todos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });

        saveTodos();

        renderTodos();
    }

    function deleteTodo(id) {
        const todoItem = document.querySelector(`.todo-item[data-id="${id}"]`);

        if (todoItem) {
            todoItem.classList.add('removing');

            setTimeout(() => {
                todos = todos.filter(todo => todo.id !== id);

                saveTodos();

                renderTodos();
            }, 300);
        }
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    const style = document.createElement('style');
    style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
            `;
    document.head.appendChild(style);
});