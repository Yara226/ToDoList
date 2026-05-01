
export default function reducer(currentState, action) {
    switch (action.type) {
        case "added":{
        const newTask = {
      id: Date.now(),
      title: action.payload.task,
      isAchieved: false,
      desc: "وصف المهمة",
    };
  const updateToDos = [...currentState, newTask];
  localStorage.setItem("tasks", JSON.stringify(updateToDos));
  return  updateToDos;
        }
        case "deleted":{
           const updateToDos =  currentState.filter((t)=>{
               return t.id !== action.payload.id;
           });
           localStorage.setItem("tasks", JSON.stringify(updateToDos));
           return updateToDos;
        }

      case "edit":{
     const updateToDos = currentState.map((t) => {
  if (t.id === action.payload.id) {
    return {
      ...t,
      title: action.payload.title,
      desc: action.payload.desc
    };
  }
  return t;
});
       localStorage.setItem("tasks", JSON.stringify(updateToDos));
       return updateToDos;
      }
      case "toggle": {
  const updated = currentState.map((t) => {
    if (t.id === action.payload.id) {
      return {
        ...t,
        isAchieved: !t.isAchieved
      };
    }
    return t;
  });

  localStorage.setItem("tasks", JSON.stringify(updated));
  return updated;
}
        default:{
            throw Error("Unknown action: " + action.type);
        }
    }
    
 
}
