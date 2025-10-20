import { createStore } from "redux";

const initialState={
    count:0
};

function reducer(state=initialState,action){
    switch(action.type){
        case "increment":
            return {count: state.count+1}
        case "decrement" :
            return {count:state.count-1}
            
        default:
            return state    
    }
}

const store=createStore (reducer)

const unsubscribe=store.subscribe(()=>{
    console.log("state changed: ",store.getState() );
})

store.dispatch({type:"increment"})
store.dispatch({type:"increment"})
store.dispatch({type:"decrement"})

unsubscribe()

