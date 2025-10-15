import { Box, Card, CardContent, Typography } from "@mui/material";
import EditIcons from "../../Icons/EditIcons";

export default function ProfileLanguage() {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        height: "200px",
        width: "100%",
      }}
    >
      {/* Profile Language Card */}
      <Card sx={{ flex: "1 1 250px", marginBottom: "5px" }}>
        <CardContent sx={{ padding: "20px", width: "385px" }}>
          <Typography variant="h6">
            Profile language{" "}
            <Box sx={{ position: "relative", marginTop: "-40px" }}>
              <EditIcons />
            </Box>
          </Typography>

          <Typography variant="body2">English</Typography>
          <br></br>
              <hr style={{ transform: "scaleY(0.3)"}} />
          <br></br>
          <Typography variant="h6">
            Public profile & URL{" "}
            <Box sx={{ position: "relative", marginTop: "-40px" }}>
              <EditIcons />
            </Box>
          </Typography>
          <Typography variant="body2">www.linkedin.com/in/anu-r2210</Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
