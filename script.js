/**
 * TaskFlow - Modern Todo Application
 * A production-ready task management app with advanced features
 */

// ========================================
// DOM Elements
// ========================================
const elements = {
  // Form
  todoForm: document.getElementById('todoForm'),
  todoInput: document.getElementById('todoInput'),
  dueDate: document.getElementById('dueDate'),
  priority: document.getElementById('priority'),
  
  // List
  todoList: document.getElementById('todoList'),
  emptyState: document.getElementById('emptyState'),
  
  // Filters & Search
  filterButtons: document.querySelectorAll('.filter-btn'),
  searchInput: document.getElementById('searchInput'),
  
  // Stats
  totalTasks: document.getElementById('totalTasks'),
  remainingTasks: document.getElementById('remainingTasks'),
  completedTasks: document.getElementById('completedTasks'),
  
  // Actions
  clearCompletedBtn: document.getElementById('clearCompletedBtn'),
  clearAllBtn: document.getElementById('clearAllBtn'),
  
  // Theme
  themeToggle: document.getElementById('themeToggle'),
  
  // Modals
  deleteModal: document.getElementById('deleteModal'),
  editModal: document.getElementById('editModal'),
  editInput: document.getElementById('editInput'),
  cancelDelete: document.getElementById('cancelDelete'),
  confirmDelete: document.getElementById('confirmDelete'),
  cancelEdit: document.getElementById('cancelEdit'),
  saveEdit: document.getElementById('saveEdit'),
  
  // Toast
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toastMessage')
};

// ========================================
// State Management
// ========================================
let state = {
  todos: [],
  currentFilter: 'all',
  currentSearchTerm: '',
  taskToDelete: null,
  taskToEdit: null,
  draggedItem: null
};

// ========================================
// Initialization
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  loadTheme();
  setupEventListeners();
  updateStats();
  checkEmptyState();
});

/**
 * Setup all event listeners
 */
function setupEventListeners() {
  // Form submission
  elements.todoForm.addEventListener('submit', handleAddTodo);
  
  // Enter key in input
  elements.todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTodo(e);
    }
  });
  
  // Filter buttons
  elements.filterButtons.forEach(btn => {
    btn.addEventListener('click', () => handleFilterChange(btn.dataset.filter));
  });
  
  // Search
  elements.searchInput.addEventListener('input', handleSearch);
  
  // Clear buttons
  elements.clearCompletedBtn.addEventListener('click', clearCompleted);
  elements.clearAllBtn.addEventListener('click', () => showDeleteModal('all'));
  
  // Theme toggle
  elements.themeToggle.addEventListener('click', toggleTheme);
  
  // Delete modal
  elements.cancelDelete.addEventListener('click', hideDeleteModal);
  elements.confirmDelete.addEventListener('click', confirmDeleteAction);
  
  // Edit modal
  elements.cancelEdit.addEventListener('click', hideEditModal);
  elements.saveEdit.addEventListener('click', saveEditAction);
  elements.editInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') saveEditAction();
  });
  
  // Close modals on overlay click
  elements.deleteModal.addEventListener('click', (e) => {
    if (e.target === elements.deleteModal) hideDeleteModal();
  });
  elements.editModal.addEventListener('click', (e) => {
    if (e.target === elements.editModal) hideEditModal();
  });
  
  // Keyboard shortcuts
  document.addEventListener('keydown', handleKeyboardShortcuts);
}

// ========================================
// Todo Operations
// ========================================

/**
 * Handle adding a new todo
 */
function handleAddTodo(e) {
  e.preventDefault();
  
  const text = elements.todoInput.value.trim();
  const dueDate = elements.dueDate.value || null;
  const priority = elements.priority.value;
  
  if (!text) {
    showToast('Please enter a task!', 'error');
    elements.todoInput.focus();
    return;
  }
  
  const todo = {
    id: generateId(),
    text: text,
    completed: false,
    dueDate: dueDate,
    priority: priority,
    createdAt: new Date().toISOString()
  };
  
  // Add to state
  state.todos.push(todo);
  
  // Add to DOM
  addTodoToDOM(todo);
  
  // Save to localStorage
  saveTodos();
  
  // Reset form
  elements.todoInput.value = '';
  elements.dueDate.value = '';
  elements.priority.value = 'medium';
  
  // Update UI
  updateStats();
  checkEmptyState();
  showToast('Task added successfully!');
  
  // Focus input for quick add
  elements.todoInput.focus();
}

/**
 * Add todo item to DOM
 */
function addTodoToDOM(todo) {
  const li = document.createElement('li');
  li.className = `todo-item${todo.completed ? ' completed' : ''}`;
  li.draggable = true;
  li.dataset.id = todo.id;
  
  // Format due date
  const dueDateFormatted = todo.dueDate ? formatDate(todo.dueDate) : null;
  const isOverdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date().toDateString();
  
  li.innerHTML = `
    <span class="drag-handle">
      <i class="fas fa-grip-vertical"></i>
    </span>
    <label class="todo-checkbox">
      <input type="checkbox" ${todo.completed ? 'checked' : ''} />
      <span class="checkbox-custom"></span>
    </label>
    <span class="priority-indicator ${todo.priority}"></span>
    <div class="todo-content">
      <span class="todo-text">${escapeHtml(todo.text)}</span>
      <div class="todo-meta">
        ${dueDateFormatted ? `<span class="${isOverdue ? 'overdue' : ''}">
          <i class="fas fa-calendar-alt"></i>
          ${dueDateFormatted}
        </span>` : ''}
        <span>
          <i class="fas fa-flag"></i>
          ${todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
        </span>
      </div>
    </div>
    <div class="todo-actions">
      <button class="edit-btn" title="Edit">
        <i class="fas fa-edit"></i>
      </button>
      <button class="delete-btn" title="Delete">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `;
  
  // Add event listeners
  const checkbox = li.querySelector('input[type="checkbox"]');
  checkbox.addEventListener('change', () => toggleTodoComplete(todo.id));
  
  const editBtn = li.querySelector('.edit-btn');
  editBtn.addEventListener('click', () => showEditModal(todo.id));
  
  const deleteBtn = li.querySelector('.delete-btn');
  deleteBtn.addEventListener('click', () => showDeleteModal(todo.id));
  
  // Drag and drop events
  li.addEventListener('dragstart', handleDragStart);
  li.addEventListener('dragend', handleDragEnd);
  li.addEventListener('dragover', handleDragOver);
  li.addEventListener('dragenter', handleDragEnter);
  li.addEventListener('dragleave', handleDragLeave);
  li.addEventListener('drop', handleDrop);
  
  elements.todoList.appendChild(li);
  applyFilters();
}

/**
 * Toggle todo completion status
 */
function toggleTodoComplete(id) {
  const todo = state.todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    
    const li = elements.todoList.querySelector(`[data-id="${id}"]`);
    if (li) {
      li.classList.toggle('completed', todo.completed);
      
      // Update overdue status
      const overdueSpan = li.querySelector('.overdue');
      if (overdueSpan && todo.completed) {
        overdueSpan.classList.remove('overdue');
      }
    }
    
    updateStats();
    showToast(todo.completed ? 'Task completed!' : 'Task marked as active');
  }
}

/**
 * Delete todo from state and DOM
 */
function deleteTodo(id) {
  const todo = state.todos.find(t => t.id === id);
  if (!todo) return;
  
  const li = elements.todoList.querySelector(`[data-id="${id}"]`);
  if (li) {
    li.classList.add('deleting');
    setTimeout(() => {
      li.remove();
      checkEmptyState();
    }, 300);
  }
  
  state.todos = state.todos.filter(t => t.id !== id);
  saveTodos();
  updateStats();
  showToast('Task deleted');
}

// ========================================
// Filter & Search
// ========================================

/**
 * Handle filter change
 */
function handleFilterChange(filter) {
  state.currentFilter = filter;
  
  // Update active button
  elements.filterButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  
  applyFilters();
}

/**
 * Apply current filters and search
 */
function applyFilters() {
  const items = elements.todoList.querySelectorAll('.todo-item');
  
  items.forEach(item => {
    const id = item.dataset.id;
    const todo = state.todos.find(t => t.id === id);
    if (!todo) return;
    
    // Filter by status
    let showByFilter = true;
    if (state.currentFilter === 'active') {
      showByFilter = !todo.completed;
    } else if (state.currentFilter === 'completed') {
      showByFilter = todo.completed;
    }
    
    // Filter by search
    const matchesSearch = state.currentSearchTerm === '' || 
      todo.text.toLowerCase().includes(state.currentSearchTerm.toLowerCase());
    
    item.style.display = (showByFilter && matchesSearch) ? 'flex' : 'none';
  });
}

/**
 * Handle search input
 */
function handleSearch(e) {
  state.currentSearchTerm = e.target.value.trim();
  applyFilters();
}

// ========================================
// Edit Modal
// ========================================

/**
 * Show edit modal
 */
function showEditModal(id) {
  const todo = state.todos.find(t => t.id === id);
  if (!todo) return;
  
  state.taskToEdit = id;
  elements.editInput.value = todo.text;
  elements.editModal.classList.add('active');
  elements.editInput.focus();
  elements.editInput.select();
}

/**
 * Hide edit modal
 */
function hideEditModal() {
  elements.editModal.classList.remove('active');
  state.taskToEdit = null;
}

/**
 * Save edited todo
 */
function saveEditAction() {
  const newText = elements.editInput.value.trim();
  if (!newText) {
    showToast('Please enter a task!', 'error');
    return;
  }
  
  const todo = state.todos.find(t => t.id === state.taskToEdit);
  if (todo) {
    todo.text = newText;
    saveTodos();
    
    // Update DOM
    const li = elements.todoList.querySelector(`[data-id="${state.taskToEdit}"]`);
    if (li) {
      li.querySelector('.todo-text').textContent = escapeHtml(newText);
    }
    
    showToast('Task updated successfully!');
  }
  
  hideEditModal();
}

// ========================================
// Delete Modal
// ========================================

/**
 * Show delete confirmation modal
 */
function showDeleteModal(id) {
  state.taskToDelete = id;
  elements.deleteModal.classList.add('active');
}

/**
 * Hide delete modal
 */
function hideDeleteModal() {
  elements.deleteModal.classList.remove('active');
  state.taskToDelete = null;
}

/**
 * Confirm delete action
 */
function confirmDeleteAction() {
  if (state.taskToDelete === 'all') {
    // Clear all todos
    elements.todoList.innerHTML = '';
    state.todos = [];
    saveTodos();
    updateStats();
    checkEmptyState();
    showToast('All tasks cleared!');
  } else {
    deleteTodo(state.taskToDelete);
  }
  
  hideDeleteModal();
}

/**
 * Clear all completed todos
 */
function clearCompleted() {
  const completedTodos = state.todos.filter(t => t.completed);
  
  if (completedTodos.length === 0) {
    showToast('No completed tasks to clear', 'info');
    return;
  }
  
  // Remove from DOM with animation
  completedTodos.forEach(todo => {
    const li = elements.todoList.querySelector(`[data-id="${todo.id}"]`);
    if (li) {
      li.classList.add('deleting');
    }
  });
  
  setTimeout(() => {
    state.todos = state.todos.filter(t => !t.completed);
    saveTodos();
    updateStats();
    checkEmptyState();
    showToast('Completed tasks cleared!');
  }, 300);
}

// ========================================
// Drag and Drop
// ========================================

/**
 * Handle drag start
 */
function handleDragStart(e) {
  state.draggedItem = this;
  this.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
}

/**
 * Handle drag end
 */
function handleDragEnd(e) {
  this.classList.remove('dragging');
  state.draggedItem = null;
  
  // Remove drag-over class from all items
  document.querySelectorAll('.todo-item').forEach(item => {
    item.classList.remove('drag-over');
  });
}

/**
 * Handle drag over
 */
function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}

/**
 * Handle drag enter
 */
function handleDragEnter(e) {
  e.preventDefault();
  if (this !== state.draggedItem) {
    this.classList.add('drag-over');
  }
}

/**
 * Handle drag leave
 */
function handleDragLeave(e) {
  this.classList.remove('drag-over');
}

/**
 * Handle drop
 */
function handleDrop(e) {
  e.preventDefault();
  
  if (state.draggedItem && this !== state.draggedItem) {
    const draggedId = state.draggedItem.dataset.id;
    const targetId = this.dataset.id;
    
    // Find indices
    const draggedIndex = state.todos.findIndex(t => t.id === draggedId);
    const targetIndex = state.todos.findIndex(t => t.id === targetId);
    
    // Reorder in state
    const [removed] = state.todos.splice(draggedIndex, 1);
    state.todos.splice(targetIndex, 0, removed);
    saveTodos();
    
    // Reorder in DOM
    const allItems = Array.from(elements.todoList.querySelectorAll('.todo-item'));
    const draggedEl = allItems.find(item => item.dataset.id === draggedId);
    const targetEl = allItems.find(item => item.dataset.id === targetId);
    
    if (draggedEl && targetEl) {
      if (draggedIndex < targetIndex) {
        targetEl.after(draggedEl);
      } else {
        targetEl.before(draggedEl);
      }
    }
    
    showToast('Task reordered');
  }
  
  this.classList.remove('drag-over');
}

// ========================================
// Theme Management
// ========================================

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  updateThemeIcon();
}

/**
 * Update theme toggle icon
 */
function updateThemeIcon() {
  const theme = document.documentElement.getAttribute('data-theme');
  const icon = elements.themeToggle.querySelector('i');
  
  if (theme === 'dark') {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
}

/**
 * Load saved theme
 */
function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon();
}

// ========================================
// LocalStorage
// ========================================

/**
 * Save todos to localStorage
 */
function saveTodos() {
  localStorage.setItem('taskflow_todos', JSON.stringify(state.todos));
}

/**
 * Load todos from localStorage
 */
function loadTodos() {
  try {
    const saved = localStorage.getItem('taskflow_todos');
    if (saved) {
      state.todos = JSON.parse(saved);
      state.todos.forEach(todo => addTodoToDOM(todo));
    }
  } catch (error) {
    console.error('Error loading todos:', error);
    state.todos = [];
  }
}

// ========================================
// UI Helpers
// ========================================

/**
 * Update statistics display
 */
function updateStats() {
  const total = state.todos.length;
  const completed = state.todos.filter(t => t.completed).length;
  const remaining = total - completed;
  
  elements.totalTasks.textContent = total;
  elements.completedTasks.textContent = completed;
  elements.remainingTasks.textContent = remaining;
}

/**
 * Check and show/hide empty state
 */
function checkEmptyState() {
  const hasTodos = state.todos.length > 0;
  elements.emptyState.classList.toggle('visible', !hasTodos);
  elements.todoList.style.display = hasTodos ? 'flex' : 'none';
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
  elements.toastMessage.textContent = message;
  
  const icon = elements.toast.querySelector('i');
  if (type === 'error') {
    icon.className = 'fas fa-exclamation-circle';
    icon.style.color = 'var(--danger)';
  } else if (type === 'info') {
    icon.className = 'fas fa-info-circle';
    icon.style.color = 'var(--primary)';
  } else {
    icon.className = 'fas fa-check-circle';
    icon.style.color = 'var(--success)';
  }
  
  elements.toast.classList.add('show');
  
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 3000);
}

/**
 * Handle keyboard shortcuts
 */
function handleKeyboardShortcuts(e) {
  // Escape to close modals
  if (e.key === 'Escape') {
    hideDeleteModal();
    hideEditModal();
  }
  
  // Ctrl/Cmd + N to focus new task input
  if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
    e.preventDefault();
    elements.todoInput.focus();
  }
}

// ========================================
// Utility Functions
// ========================================

/**
 * Generate unique ID
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Format date for display
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow';
  } else {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
    });
  }
}
