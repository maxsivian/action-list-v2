import {configureStore} from "@reduxjs/toolkit"
import tasksReducer from "./tasksSlice"
import themesReducer from "./themesSlice"
import routeReducer from "./routeSlice"

export const store = configureStore({
    reducer:{
        core: tasksReducer,
        themes: themesReducer,
        route: routeReducer
    }
})
