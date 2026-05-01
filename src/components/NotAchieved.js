import { useContext } from "react";
import ContextToDo from "./context/ContextToDo";
import Tasks from "./Tasks";

export default function NotAchieved() {
  const { tasks } = useContext(ContextToDo);

  const notachieved = tasks.filter(t => !t.isAchieved);

  return (
    <>
    
      
 {notachieved.length === 0 ? (
         <p>No achieved tasks</p>
       ) : (
         notachieved.map(task => (
           <Tasks key={task.id} {...task} />
         ))
       )}
    </>
  );
}