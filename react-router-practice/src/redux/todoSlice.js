import { createSlice } from "@reduxjs/toolkit";

const initialSate = {
    todos: [],
    edit: null,
}

const todoSlice = createSlice({
    name: "todo",
    initialState: initialSate,
    reducers: {
        addTodo: (state,action) => {

            state.todos.push(action.payload);
        },
        deleteTodo: (state,action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload);
        },
        toggleTodo: (state,action) => {
            const todo = state.todos.find((todo) => todo.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }

        },
        updateTodo: (state,action) => {
            const {id, todo} = action.payload;
            const existingTodo = state.todos.find((t) => t.id === id);
            if (existingTodo) {
                existingTodo.todo = todo;
            }
        },
    }
});

export const { addTodo, deleteTodo, toggleTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;