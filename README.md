# ✨ TaskFlow - Modern Todo Application

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Version-2.0-blue?style=for-the-badge">
</p>

<p align="center">
  A beautiful, production-ready <strong>Task Management Application</strong> built with modern HTML, CSS, and JavaScript. Organize your life with style! 🚀
</p>

---

## 🎯 Overview

TaskFlow is a fully-featured todo application that helps you manage your daily tasks efficiently. With a modern interface, advanced features like drag-and-drop reordering, priority levels, and due dates, TaskFlow makes task management a breeze.

---

## 🌟 Key Features

### Core Functionality
| Feature | Description |
|---------|-------------|
| ➕ **Add Tasks** | Create new tasks with optional due dates and priority levels |
| ✅ **Complete Tasks** | Mark tasks as done with a single click |
| ✏️ **Edit Tasks** | Modify existing tasks through an intuitive modal |
| 🗑️ **Delete Tasks** | Remove tasks with confirmation dialogs |
| 🔍 **Search** | Find any task instantly with real-time search |
| 🎯 **Filter** | View All, Active, or Completed tasks |

### Advanced Features
| Feature | Description |
|---------|-------------|
| 📅 **Due Dates** | Set optional due dates with overdue indicators |
| 🚦 **Priority Levels** | Low (🟢), Medium (🟡), High (🔴) with color coding |
| 🖱️ **Drag & Drop** | Reorder tasks by dragging them anywhere |
| 💾 **Auto-Save** | All data saved automatically to localStorage |
| 🌗 **Dark/Light Mode** | Toggle between themes with system preference detection |
| ⌨️ **Keyboard Shortcuts** | Ctrl+N for new task, Escape to close modals |

### Statistics Dashboard
- 📊 Total tasks count
- ⏳ Remaining tasks
- ✅ Completed tasks

---

## 🎨 Design Highlights

- **Modern UI** with indigo-purple gradient theme
- **Card-based design** with subtle shadows
- **Smooth animations** for all interactions
- **Responsive layout** - works on all devices
- **Accessible** with proper contrast and focus states

---

## 📱 Responsive Design

TaskFlow looks great on every screen size:

```
┌─────────────────────────────────────┐
│           Desktop (>768px)          │
│  [Stats] [Input Card] [Todo List]  │
└─────────────────────────────────────┘

┌─────────────────────┐
│      Tablet         │
│  (< 768px)         │
│  [Stats]           │
│  [Input]           │
│  [List]            │
└─────────────────────┘

┌───────────┐
│  Mobile   │
│ (<480px)  │
│ [Stats]   │
│ [Input]   │
│ [Actions] │
└───────────┘
```

---

## 🗂️ Project Structure

```
todo-webapp/
│
├── 📄 index.html          # Main HTML structure
├── 🎨 style.css           # Complete styling (1400+ lines)
├── ⚙️ script.js           # JavaScript logic (450+ lines)
└── 📖 README.md           # This documentation
```

---

## 🚀 Getting Started

### Quick Start

1. **Clone or download** the project
2. Open `index.html` in your browser
3. Start adding tasks!

### Using a Local Server (Recommended)

```bash
# Python 3
python -m http.server 8000
# Visit: http://localhost:8000

# Node.js (if installed)
npx serve .
# Visit: http://localhost:3000
```

### Live Server (VS Code)

1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Add task (when in input) |
| `Ctrl + N` | Focus new task input |
| `Escape` | Close any modal |

---

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with variables, flexbox, grid
- **ES6+ JavaScript** - Clean, modern JavaScript
- **localStorage** - Persistent data storage
- **Font Awesome 6** - Icon library
- **Google Fonts** - Poppins typeface

### Browser Support
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

## 🎭 User Experience Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Add Task   │────▶│   Save Data  │────▶│  Update UI   │
└──────────────┘     └──────────────┘     └──────────────┘
       │                                           │
       ▼                                           ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Input Form │     │localStorage  │     │ Task List    │
│  + Options  │     │   Persist    │     │ + Animations │
└──────────────┘     └──────────────┘     └──────────────┘
```

---

## 📈 What's New in v2.0

| Feature | v1.0 | v2.0 |
|---------|------|------|
| Theme Toggle | ✅ | ✅ (smooth transition) |
| Search | ✅ | ✅ (real-time) |
| localStorage | ✅ | ✅ (improved) |
| Due Dates | ❌ | ✅ |
| Priority Levels | ❌ | ✅ |
| Drag & Drop | ❌ | ✅ |
| Edit Tasks | ❌ | ✅ (modal) |
| Delete Confirm | ❌ | ✅ (modal) |
| Statistics | ❌ | ✅ |
| Animations | ❌ | ✅ |
| Responsive | Basic | Full |

---

## 🤝 Contributing

Feel free to fork this project and make your own improvements!

---

## 📄 License

MIT License - Feel free to use this project for any purpose.

---

## 🙏 Acknowledgments

- [Font Awesome](https://fontawesome.com) for icons
- [Google Fonts](https://fonts.google.com) for Poppins font
- [MDN Web Docs](https://developer.mozilla.org) for documentation

---

<p align="center">
  Made with ❤️ using HTML, CSS & JavaScript
</p>

<p align="center">
  <strong>TaskFlow</strong> - Organize. Achieve. Flow. 🌊
</p>
