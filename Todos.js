const initialState=[]

export default function Todos(state=initialState,action){
  switch (action.type){
    case "add":
        return [...state,{id:Date.now(),text:action.payload,completed:false}]
    case "delete":
        return state.filter(todo=>todo.id!==action.payload) 
    default :
    return state     
  }
}