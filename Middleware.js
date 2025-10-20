import { applyMiddleware, createStore } from "redux"

const initialState={
    count:0
}

function reducer(state=initialState,action){
    switch(action.type){
        case "increment":
            return {count:state.count+1}
        case "decrement":
            return {count:state.count-1}
        default :
        return state        
    }
}

const middleware=(store)=>(next)=>(action)=>{
    console.log("dispatching action :",action);
    const result=next(action)
    console.log("next action :",store.getState());
    return result     
}

const store=createStore(reducer,applyMiddleware(middleware))
 store.dispatch({type:"increment"})
 store.dispatch({type:"increment"})
 store.dispatch({type:"decrement"})
 store.dispatch({type:"decrement"})