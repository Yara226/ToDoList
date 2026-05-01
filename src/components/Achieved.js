import { useContext } from "react";
import ContextToDo from "./context/ContextToDo";
import Tasks from "./Tasks";

export default function Achieved() {
const{tasks}=useContext(ContextToDo);

  const achieved = tasks.filter(task => task.isAchieved);
const ctx = useContext(ContextToDo);
console.log("CTX:", ctx);
  return (
    <>
      {achieved.length === 0 ? (
        <p>No achieved tasks</p>
      ) : (
        achieved.map(task => (
          <Tasks key={task.id} {...task} />
        ))
      )}
    </>
  );
}