import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import {
  addTask,
  deleteTask,
  toggleComleted,
  fetchTasks,
} from "./tasksOperations";

const actions = [addTask, deleteTask, toggleComleted, fetchTasks];

const handleAddTask = (state, action) => {
  state.items.push(action.payload);
};

const handleFetchTasks = (state, action) => {
  state.items = action.payload;
};

const handleDeleteTask = (state, action) => {
  const idx = state.items.findIndex((item) => item.id === action.payload.id);
  if (idx !== -1) state.items.splice(idx, 1);
};

const handleToggle = (state, action) => {
  const idx = state.items.findIndex((item) => item.id === action.payload.id);
  if (idx !== -1) state.items.splice(idx, 1, action.payload);
};

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  extraReducers: (builder) =>
    builder
      .addCase(fetchTasks.fulfilled, handleFetchTasks)
      .addCase(addTask.fulfilled, handleAddTask)
      .addCase(deleteTask.fulfilled, handleDeleteTask)
      .addCase(toggleComleted.fulfilled, handleToggle)
      .addMatcher(
        isAnyOf(...actions.map((action) => action.fulfilled)),
        (state) => {
          state.isLoading = false;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(...actions.map((action) => action.pending)),
        (state) => {
          state.isLoading = true;
        },
      )
      .addMatcher(
        isAnyOf(...actions.map((action) => action.rejected)),
        (state, action) => {
          state.isLoading = false;
          state.error = action.payload;
        },
      ),
});

export const tasksReducer = taskSlice.reducer;
