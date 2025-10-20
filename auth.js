
const initialauthstate={
    user:null,
    isAuthenticated:false
}
 export default function authreducer(state=initialauthstate,action){
    switch(action.type){
        case "login":
            return {...state, user:action.payload, isAuthenticated:true};
        case "logout":
            return{...state, user:null, isAuthenticated:false};
            
        default:
            return state;    
    }
}