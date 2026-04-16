# Task Manager - React State Management

A React application demonstrating how to manage arrays and objects in React state immutably using the spread operator, array map(), and array filter() methods.

## Author
- Eric Cashman
- AD312

## Built With
- React
- Vite
- JavaScript (ES6+)

## How to Run

1. Clone the repository:
   git clone Github.com/Eric-Cashman/task-manager-app.git

2. Navigate into the project folder:
   cd task-manager-app

3. Install dependencies:
   npm install

4. Start the development server:
   npm run dev

5. Open your browser and go to:
   http://localhost:5173

## Features

- **Add Tasks**: Type a task name and click Add Task or press Enter to add it to the list
- **Complete Tasks**: Click Complete to mark a task as done with a strikethrough effect
- **Undo Tasks**: Click Undo to mark a completed task as incomplete again
- **Delete Tasks**: Remove a task from the list without affecting others
- **Task Counter**: Displays how many tasks are completed out of the total

## Concepts Demonstrated

- Immutable array updates using spread syntax
- Array .map() for updating specific items in state
- Array .filter() for removing items from state
- Controlled input fields in React
- Conditional rendering based on task completion status