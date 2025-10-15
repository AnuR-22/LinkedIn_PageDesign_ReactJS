import EditIcon from '@mui/icons-material/Edit';
import { IconButton } from '@mui/material';

function EditButton() {
  return (
    <IconButton sx={{marginLeft:"80%",
     transition: "background-color 0.3s ease",
    "&:hover": {
      backgroundColor: "rgba(242, 233, 233, 0.6)",
    },}} aria-label="edit">
      <EditIcon />
    </IconButton>
  );
}

export default EditButton;
