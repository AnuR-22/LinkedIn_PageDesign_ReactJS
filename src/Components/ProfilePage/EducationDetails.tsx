import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditIcons from "../../Icons/EditIcons";
import AddSharpIcon from "@mui/icons-material/AddSharp";
import CollageImage from "../../assets/Collage.png";
import DiamondTwoToneIcon from "@mui/icons-material/DiamondTwoTone";
import UniversityImage from "../../assets/UniversityImage.png";
import { CardActions } from "@mui/material";
import EastIcon from "@mui/icons-material/East";

export default function EducationDetails() {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Box sx={{ display: "flex" }}>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{ flexGrow: 1 }}
          >
            Education
          </Typography>
          <Button
            sx={{
              marginRight: "20px",
              color: "black",
              height: "30px",
              width: "125px",
              marginLeft: "50%",
            }}
          >
            <AddSharpIcon />
          </Button>
          <Box sx={{ marginRight: "80px" }}>
            <EditIcons />
          </Box>
        </Box>
        <Box sx={{ display: "flex", gap: 2 }}>
          <img src={CollageImage} alt="COllage logo" width="50px" />
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: "bold",
              mt: 2,
              "&:hover": {
                color: "RoyalBlue",
                textDecoration: "underline",
              },
            }}
          >
            Ghousiacollege of Engineering Ramanagara
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ ml: "65px", fontSize: "13px" }}>
          Bachedlor of Engineering - BE,Electonics and communication
        </Typography>
        <Typography variant="body2" sx={{ ml: "65px", color: "grey" }}>
          Aug 2018-Jul 2022
        </Typography>
        <Typography variant="body2" sx={{ ml: "65px", fontSize: "13px" }}>
          Grade:8.3cgpa
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: "bold",
            fontSize: "13px",
            display: "flex",

            ml: 8,
            mt: 2,
            "&:hover": {
              color: "RoyalBlue",
              textDecoration: "underline",
            },
          }}
        >
          <DiamondTwoToneIcon sx={{ width: "20px" }} />
          Microft Word and Microsoft PoewerPoint
        </Typography>
            <hr style={{ transform: "scaleY(0.3)"}} />
        <Box sx={{ display: "flex", gap: 2,mt:1 }}>
          <img src={UniversityImage} alt="COllage logo" width="50px" />
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: "bold",
              mt: 2,
              "&:hover": {
                color: "RoyalBlue",
                textDecoration: "underline",
              },
            }}
          >
            Visvesvaraya Technological University
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ ml: "65px", fontSize: "13px" }}>
          Bachedlor of Engineering - BE,Electonics and communication
        </Typography>
        <Typography variant="body2" sx={{ ml: "65px", color: "grey" }}>
          Aug 2018-Jul 2022
        </Typography>
        <Typography variant="body2" sx={{ ml: "65px", fontSize: "13px" }}>
          Grade:A
        </Typography>
      </CardContent>
          <hr style={{ transform: "scaleY(0.3)"}} />
      <CardActions sx={{ justifyContent: "center",
           "&:hover":{
          backgroundColor:" rgba(241, 239, 236, 1)"
        }
       }}>
        <Typography
          variant="body2"
          fontWeight="bold"
          color="grey"
          display="flex"
         
        >
          Show all 3 Educations
          <EastIcon />
        </Typography>
      </CardActions>
    </Card>
  );
}
