import { useContext, useState} from "react";
import {
  Card, CardContent, CardActions,
  Typography, IconButton,
  Dialog, DialogTitle, DialogContent,
 DialogActions,
  Button, TextField
} from "@mui/material";
import { useSnackbar } from "./context/SnackbarContext";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import DelDialog from "../../src/DelDialog.js";
import ContextToDo from "./context/ContextToDo";


export default function Tasks({ id, title, desc, isAchieved }) {
 const { showSnackbar } = useSnackbar();

  const { dispatch } = useContext(ContextToDo);

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);


  const [editTitle, setEditTitle] = useState(title);
  const [editDesc, setEditDesc] = useState(desc);

  // DELETE
  const handleDelete = () => {
  dispatch({ type: "deleted", payload: { id } });
  setOpen(false);
  showSnackbar("تم الحذف ✔️");
};

  // EDIT
const handleEditSubmit = (e) => {
  e.preventDefault();
  dispatch({
    type: "edit",
    payload: { id, title: editTitle, desc: editDesc }
  });
  setOpenEdit(false);
  showSnackbar("تم التعديل ✔️");
};

  // TOGGLE
 const toggleAchieved = () => {
  dispatch({ type: "toggle", payload: { id } });
};

  return (
    <>
      <Card
        sx={{ minWidth: 275 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          margin: "20px auto",
          direction: "rtl",
          backgroundColor: "lightgray"
        }}
      >
        <CardContent>
          <Typography variant="h5">{title}</Typography>
          <Typography>{desc}</Typography>
        </CardContent>

        <CardActions>

          {/* DELETE */}
          <IconButton onClick={() => setOpen(true)} style={{ color: "red" }}>
            <DeleteIcon />
          </IconButton>

          {/* TOGGLE */}
          <IconButton onClick={toggleAchieved} style={{ color: "green" }}>
            {isAchieved ? <CloseIcon /> : <CheckIcon />}
          </IconButton>

          {/* EDIT */}
          <IconButton onClick={() => setOpenEdit(true)} style={{ color: "blue" }}>
            <EditIcon />
          </IconButton>

        </CardActions>
      </Card>

      {/* DELETE DIALOG */}
     <DelDialog
  open={open}
  onClose={() => setOpen(false)}
  onConfirm={handleDelete}
/>

      {/* EDIT DIALOG */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
        <DialogTitle>Edit Task</DialogTitle>

        <DialogContent>
          <form onSubmit={handleEditSubmit} id="edit-form">

            <TextField
              fullWidth
              margin="dense"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />

            <TextField
              fullWidth
              margin="dense"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
            />

          </form>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button type="submit" form="edit-form">Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}