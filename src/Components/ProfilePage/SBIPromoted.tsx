import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";

import BackgroundImage from "../../assets/profilebackground.png";
import SBIPromoted from "../../assets/SBILogo.png";
import MultipleAvathar from "../../AvatharDesign/MultipleAvathar";
export default function ProfileSection() {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
      
        width: "100%",
      }}
    >
      <Card sx={{ flex: "1 1 250px", marginBottom: "5px" }}>
        <CardContent sx={{ padding: "0px", width: "100%" }}>
          <CardMedia
            sx={{ height: 140,width:"100%" }}
            image={BackgroundImage}
            title="green iguana"
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              paddingLeft: "20px",
              marginTop: "-50px",
            }}
          >
            <img src={SBIPromoted} alt="sbi logo" style={{ width: "100px" }} />
          </Box>
          <Box sx={{ padding: "10px" }}>
            <Typography variant="body2" fontWeight="bold">
              State Bank of India
            </Typography>

            <Typography variant="body2">
              Anu, you might like to follow State Bank of India
            </Typography>
            <Typography variant="caption">
              Anu, stay informed on industry news and trends
            </Typography>
            <Box display="flex" paddingLeft="65px">
              <MultipleAvathar />
              <Typography variant="caption">
                <strong>Deepak </strong>& 218 other connections also follow
              </Typography>
            </Box>

            <br></br>

            <Button
              variant="outlined"
              sx={{ borderRadius: "30px", width: "90%", textTransform: "none" }}
            >
              Follow
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
