import React, { useState } from "react";
import Button from "@mui/material/Button";

import ContextToDo from "./context/ContextToDo.js";
import { useContext } from "react";
import { useSnackbar } from "./context/SnackbarContext";


export default function Home() {
  const { showSnackbar } = useSnackbar();
  const { dispatch } = useContext(ContextToDo);

  const [task, setTasks] = useState("");

  const addTask = () => {
    if (task.trim() === "") {
      alert("يرجى إدخال مهمة جديدة");
      return;
    }

    dispatch({ type: "added", payload: { task } });

    setTasks("");
    showSnackbar("تمت اضافة المهمة بنجاح ✔️");
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      margin: "auto",
      gap: "10px",
      marginTop: "20px",
      flexDirection: "column",
      alignItems: "center",
    }}>
      
      <input
        type="text"
        placeholder="أكتب مهمتك"
        value={task}
        style={{ width: "30%" }}
        onChange={(e) => setTasks(e.target.value)}
      />

      <Button
        variant="contained"
        onClick={addTask}
        disabled={task.trim() === ""}
      >
        إضافة
      </Button>
    </div>
  );
}
 