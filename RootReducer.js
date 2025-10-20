import { combineReducers } from "redux";
import authreducer from "./auth.js";
import Todos from "./Todos.js";


export const RootReducer=combineReducers({
todos:Todos,
auth:authreducer,
})