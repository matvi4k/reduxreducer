// import { legacy_createStore as createStore } from "redux";
// import { rootReducer } from "./reducer";
// import { devToolsEnhancer } from "@redux-devtools/extension";

import { tasksReducer } from "./tasksSlice";

// const enhancer = devToolsEnhancer();

// export const store = createStore(rootReducer, enhancer);

export const store = configureStore({
    reducer: {},
    tasks: tasksReducer,
    filters: filtersReducer: 
})