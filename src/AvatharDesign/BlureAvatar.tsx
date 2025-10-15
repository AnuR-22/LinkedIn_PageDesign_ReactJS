
import { Stack } from "@mui/material";
import Avatar from "@mui/material/Avatar";

export default function BlurredProfile() {
  return (
    <Stack >
    <Avatar
      src="/profile.jpg" // replace with your image path
      sx={{
        width: 40,
        height: 40,
        filter: "blur(4px)", // adjust blur strength
      }}
    />
    
    
    </Stack>
  );
}
