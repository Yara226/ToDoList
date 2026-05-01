import { useContext } from "react";
import ContextToDo from "./context/ContextToDo";
import Tasks from "./Tasks";

export default function Alltodo() {
  const { taskList } = useContext(ContextToDo);

  return (
    <>
      {taskList.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        taskList.map((todo) => (
          <Tasks key={todo.id} {...todo} />
        ))
      )}
    </>
  );
}