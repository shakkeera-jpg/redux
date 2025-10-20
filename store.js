import { createStore } from "redux";
import { RootReducer } from "./RootReducer.js";


const store=createStore(
    RootReducer
)

store.dispatch({ type: "ADD_TODO", payload: "Learn Redux" });
store.dispatch({ type: "LOGIN", payload: "Alice" });

console.log(store.getState());