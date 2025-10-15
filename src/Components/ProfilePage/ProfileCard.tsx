import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import BackgroundImage from "../../assets/profilebackground.png";
import Avathar from "../../AvatharDesign/Avathar";
import EditIcons from "../../Icons/EditIcons";
import Stack from "@mui/material/Stack";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import { Box, IconButton } from "@mui/material";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import CollageImage from "../../assets/Collage.png";

export default function ProfileCard() {
  return (
    <Card sx={{ width: "100%" }}>
      <CardMedia
        sx={{ height: 140 }}
        image={BackgroundImage}
        title="green iguana"
      />

      <Box
        sx={{
          backgroundColor: "white",
          borderRadius: "50%",
          width: "135px",
          height: "135px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: 2,
          marginTop: "-100px",
          marginLeft: "50px",
        }}
      >
        <Avathar />
      </Box>
      <IconButton
        sx={{
          backgroundColor: "white",
          borderRadius: "50%",
          marginLeft: "94%",
          marginTop: "-42%",
          padding:"4px"
          
        }}
      >
        <CameraAltIcon sx={{ fontSize: 20 }} />
      </IconButton>

      <CardContent sx={{ marginTop: "-40px" }}>
        <Box sx={{ position: "relative", marginLeft: "44%" }}>
          <EditIcons />
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "nowrap",
            gap: 1,
          }}
        >
          <Typography variant="h5">Anu R</Typography>
          <Typography variant="subtitle2" sx={{ color: "grey" }}>
            She/Her
          </Typography>

          <Button
            variant="outlined"
            sx={{ borderStyle: "dashed", borderRadius: "30px" }}
            color="primary"
          >
            <VerifiedUserIcon sx={{ mr: 1 }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: "0.90rem",
                textTransform: "none",
              }}
            >
              Add verification badge
            </Typography>
          </Button>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              maxWidth: "250px",
              marginLeft: "18%",
            }}
          >
            <img
              src={CollageImage}
              alt="College Logo"
              style={{ width: 24, height: 24, borderRadius: 4 }}
            />
            <Typography
              variant="body2"
              sx={{ fontWeight: "bold", color: "#525252" }}
            >
              Ghousia college of engineering Ramanagara
            </Typography>
          </Box>
        </Box>

        <Typography variant="body2" width="63%">
          Full Stack Developer| .Net c#|React js| SQL | JAVA | HTML | CSS |
          HYBERNATE | JDBC and SPRING|node js Course certified and looking for
          an opportunity to implement my technical skills to build a strong
          career.
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: "13px",
            gap: 1,
            mt: 2,
            display: "flex",
            color: "grey",
          }}
           component="div"
        >
          Bengaluru, Karnataka, India
          <h1 style={{ fontSize: "13px", color: "rgba(61, 150, 239, 1)" }}>
            .Contact informed
          </h1>
        </Typography>
        <Typography variant="body2"  component="div">
          <h2 style={{ fontSize: "13px", color: "rgba(61, 150, 239, 1)" }}>
            500+ connections
          </h2>
        </Typography>
      </CardContent>
      <CardActions>
        <Stack spacing={2} direction="row">
          <Button
            variant="contained"
            sx={{ borderRadius: "30px", textTransform: "none" }}
          >
            Contained
          </Button>
          <Button
            variant="outlined"
            sx={{ borderRadius: "30px", textTransform: "none" }}
          >
            Add profile section
          </Button>
          <Button
            variant="outlined"
            sx={{ borderRadius: "30px", textTransform: "none" }}
          >
            Enhance profile
          </Button>
          <Button
            variant="outlined"
            sx={{ borderRadius: "30px", textTransform: "none" }}
          >
            Resource
          </Button>
        </Stack>
      </CardActions>
    </Card>
  );
}
