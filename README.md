# Kanban Board

A modern Kanban-style task management application built with React, TypeScript, TailwindCSS, Context API, and dnd-kit.

## Features

### Task Management

* Create new tasks
* Edit existing tasks
* Delete tasks
* Assign priority levels (Low, Medium, High)
* Add descriptions
* Set due dates

### Kanban Workflow

* To Do
* In Progress
* Done

### Drag and Drop

* Move tasks between columns using drag-and-drop
* Real-time UI updates
* Automatic persistence

### Search & Filter

* Search tasks by title
* Search tasks by description
* Filter by priority

### Statistics Dashboard

* Total tasks count
* To Do count
* In Progress count
* Done count

### Dark Mode

* Toggle between light and dark themes

### Local Storage Persistence

* Tasks are automatically saved in browser localStorage
* Data remains available after page refresh

---

## Tech Stack

* React 19
* TypeScript
* Vite
* TailwindCSS
* Context API
* dnd-kit
* react-hot-toast
* UUID

---

## Project Structure

```text
src/
│
├── components/
│   ├── Board.tsx
│   ├── BoardStats.tsx
│   ├── Column.tsx
│   ├── DarkModeToggle.tsx
│   ├── PriorityFilter.tsx
│   ├── SearchBar.tsx
│   ├── TaskCard.tsx
│   ├── TaskForm.tsx
│   └── TaskModal.tsx
│
├── context/
│   └── TaskContext.tsx
│
├── data/
│   └── columns.ts
│
├── hooks/
│   └── useLocalStorage.ts
│
├── types/
│   └── task.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project directory:

```bash
cd kanban-board
```

Install dependencies:

```bash
npm install
```

---

## Run Development Server

```bash
npm run dev
```

Application runs at:

```text
http://localhost:5173
```

---

## Build Production Version

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## How to Use

### Create Task

1. Enter task title.
2. Add description.
3. Select priority.
4. Choose due date.
5. Click Add Task.

### Edit Task

1. Click Edit on a task card.
2. Update details.
3. Click Save.

### Delete Task

1. Click Delete.
2. Confirm deletion.

### Move Tasks

1. Drag a task card.
2. Drop it into another column.
3. Status updates automatically.

---

## Data Persistence

All tasks are stored in browser localStorage.

Storage Key:

```text
kanban_tasks
```

Tasks remain available after browser refresh.

---

## Future Enhancements

* User authentication
* Backend API integration
* Multiple boards
* Task comments
* File attachments
* Team collaboration
* Activity history
* Notifications
* Calendar view

---

## Author

Kanban Board Application built using React, TypeScript, TailwindCSS, Context API, and dnd-kit.
