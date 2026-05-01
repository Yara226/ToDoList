import Snackbar from "@mui/material/Snackbar";
import Box from "@mui/material/Box";
import { useSnackbar } from "./context/SnackbarContext.js";

export default function SnackBar() {
  const { open, message } = useSnackbar();

  return (
    <Box>
      <Snackbar
        open={open}
        message={message}
      />
    </Box>
  );
}