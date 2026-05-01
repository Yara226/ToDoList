import { useContext } from "react";
import ContextToDo from "./context/ContextToDo";
import Tasks from "./Tasks";

export default function All() {
 const { tasks } = useContext(ContextToDo);

const ctx = useContext(ContextToDo);
console.log("CTX:", ctx);
  return (
    <>
      {tasks.length === 0 ? (
        <p>No achieved tasks</p>
      ) : (
        tasks.map(task => (
          <Tasks key={task.id} {...task} />
        ))
      )}
    </>
  );
}