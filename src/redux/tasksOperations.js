import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/todos";

export const fetchTasks = createAsyncThunk(
    "tasks/fetchAll" ,
    async (_ , thunkApi) => {
        try {
            const response = await axios.get(`${BASE_URL}`)
           
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error.message)
            }
    }
)

export const addTask = createAsyncThunk(
    "tasks/addTask",
    async (text, thunkApi) => {
        try {
            const response = await axios({
                url: BASE_URL,
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
             body:JSON.stringify({title:text , completed:false}),
            });
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error.message);
        }
    }
)

export const deleteTask = createAsyncThunk(
    "tasks/delete",
    async (taskId, thunkApi) => {
        try {
            const response = await axios.delete(`${BASE_URL}/${taskId}`)
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error.message)
        }
    }
)

export const toggleComleted = createAsyncThunk(
    "tasks/toggleCompleted",
    async (task , thunkApi) => {
        try {
            const response = await axios.patch(`${BASE_URL}/${task.id}`, {completed:!task.completed})
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error.message)
        }
    }
)