// tasksSlice.js

import { createSlice, nanoid } from "@reduxjs/toolkit"

const initialState = {
    pendingTasks: JSON.parse(localStorage.getItem("pending-tasks-v2")) || [],
    completedTasks: JSON.parse(localStorage.getItem("completed-tasks-v2")) || [],
    popupVisible: false,
    taskToUpdate: null,
};

const storePTtoLS = (array) => {
    localStorage.setItem("pending-tasks-v2", JSON.stringify(array))
}

const storeCTtoLS = (array) => {
    localStorage.setItem("completed-tasks-v2", JSON.stringify(array))
}

const handleShowPopup = (state, action) => {
    state.popupVisible = true;
    state.taskToUpdate = action.payload;
};

const handleHidePopup = (state) => {
    state.popupVisible = false;
    state.taskToUpdate = null;
};

const handleAddTask = (state, action) => {
    const task = {
        id: nanoid(),
        title: action.payload.title,
        desc: action.payload.desc,
        isCompleted: false,
        isImportant: false
    }
    state.pendingTasks.unshift(task)
    storePTtoLS(state.pendingTasks)
}

const handleDeleteTask = (state, action) => {
    // console.log("action.payload.id", action.payload.id);
    // console.log("action.payload.arrayName", action.payload.arrayName);

    if (action.payload.arrayName == "pt") {
        state.pendingTasks = state.pendingTasks.filter(item => item.id !== action.payload.id)
        storePTtoLS(state.pendingTasks)
    }
    else {
        state.completedTasks = state.completedTasks.filter(item => item.id !== action.payload.id)
        storeCTtoLS(state.completedTasks)
    }
}

const handleUpdateTask = (state, action) => {
    console.log("action.payload.id", action.payload.id);
    console.log("action.payload.arrayName", action.payload.arrayName);

    const { id, title, desc } = action.payload;
    let task;
    if (action.payload.arrayName == "pt") {
        task = state.pendingTasks.find(task => task.id === id);
        storePTtoLS(state.pendingTasks)
    }
    else {
        task = state.completedTasks.find(task => task.id === id);
        storeCTtoLS(state.completedTasks)
        // bug
    }

    if (task) {
        task.title = title;
        task.desc = desc;
    }
    state.popupVisible = false;
    state.taskToUpdate = null;

};



const handleToggleTaskCompletion = (state, action) => {
    // console.log("action.payload.id", action.payload.id);
    // console.log("action.payload.arrayName", action.payload.arrayName);

    let taskIndex
    let task;
    if (action.payload.arrayName == "pt") {
        taskIndex = state.pendingTasks.findIndex(task => task.id === action.payload.id);
        if (taskIndex === -1) return;
        task = state.pendingTasks[taskIndex];
    }
    else {
        taskIndex = state.completedTasks.findIndex(task => task.id === action.payload.id);
        if (taskIndex === -1) return;
        task = state.completedTasks[taskIndex];
    }

    task.isCompleted = !task.isCompleted;

    if (task.isCompleted) {
        state.pendingTasks.splice(taskIndex, 1);
        state.completedTasks.unshift(task);
    } else {
        state.completedTasks.splice(taskIndex, 1);
        state.pendingTasks.unshift(task);
    }

    storePTtoLS(state.pendingTasks)
    storeCTtoLS(state.completedTasks)
};


const handleSortImportantTasks = (state, action) => {

    console.log("action.payload.id", action.payload.id);
    console.log("action.payload.arrayName", action.payload.arrayName);

    let taskIndex
    let task;
    if (action.payload.arrayName == "pt") {
        taskIndex = state.pendingTasks.findIndex(task => task.id === action.payload.id);
        if (taskIndex === -1) return;
        task = state.pendingTasks[taskIndex];
        task.isImportant = !task.isImportant;
        if (task.isImportant) {
            state.pendingTasks.splice(taskIndex, 1);
            state.pendingTasks.unshift(task);
        }
    }
    else {
        taskIndex = state.completedTasks.findIndex(task => task.id === action.payload.id);
        if (taskIndex === -1) return;
        task = state.completedTasks[taskIndex];
        task.isImportant = !task.isImportant;
        if (task.isImportant) {
            state.completedTasks.splice(taskIndex, 1);
            state.completedTasks.unshift(task);
        }
    }

    storePTtoLS(state.pendingTasks)
    storeCTtoLS(state.completedTasks)
};


const handleClearLocalStorage = (state) => {
    let answer = confirm("ARE YOU SURE TO DELETE ALL TASKS ?")
    if (!answer) return

    localStorage.clear()
    state.pendingTasks = []
    state.completedTasks = []

}

const handleClearCompletedTasks = (state) => {
    let answer = confirm("ARE YOU SURE TO DELETE ALL COMPLETED TASKS ?")
    if (!answer) return

    // state.pendingTasks = state.pendingTasks.filter(task => !task.isCompleted)
    state.completedTasks = []
    storeCTtoLS(state.completedTasks)
}

// const handleSyncData = (state, action) => {
//     state.pendingTasks = action.payload
// }

const handleSyncTabsPendingTasks = (state, action) => {
    state.pendingTasks = action.payload
}

const handleSyncTabsCompletedTasks = (state, action) => {
    state.completedTasks = action.payload
}



export const tasksSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {
        addTask: handleAddTask,
        deleteTask: handleDeleteTask,
        updateTask: handleUpdateTask,
        showPopup: handleShowPopup,
        hidePopup: handleHidePopup,
        toggleTaskCompletion: handleToggleTaskCompletion,
        sortImportantTasks: handleSortImportantTasks,
        clearLocalStorage: handleClearLocalStorage,
        clearCompletedTasks: handleClearCompletedTasks,
        syncDataTabsPendingTasks: handleSyncTabsPendingTasks,
        syncDataTabsCompletedTasks: handleSyncTabsCompletedTasks,
    }

})


export const { addTask, deleteTask, updateTask, showPopup, hidePopup, toggleTaskCompletion, sortImportantTasks, clearLocalStorage, clearCompletedTasks, syncDataTabsPendingTasks, syncDataTabsCompletedTasks } = tasksSlice.actions

export default tasksSlice.reducer


// const handleSortImportantTasks = (state, action) => {
//     const taskIndex = state.values.findIndex(task => task.id === action.payload);
//     if (taskIndex !== -1) {
//         // Clone the array to trigger state updates
//         // state.values = [...state.values];
//         state.values[taskIndex].isImportant = !state.values[taskIndex].isImportant;
//         state.values.sort((a, b) => b.isImportant - a.isImportant);
//     }
// };
