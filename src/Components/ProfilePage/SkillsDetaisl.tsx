import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditIcons from "../../Icons/EditIcons";
import AddSharpIcon from "@mui/icons-material/AddSharp";
import CollageImage from "../../assets/Collage.png";
import { CardActions } from "@mui/material";
import EastIcon from "@mui/icons-material/East";

export default function SkillsDetails() {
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
          Skills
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
        <Typography variant="body2" sx={{
              fontWeight: "bold",
               "&:hover":{
        color:"RoyalBlue",
        textDecoration:"underline"
    }
}}>Microsoft PowerPoint
        </Typography>
        <Box sx={{ display: "flex", gap: 2,mt:2,mb:2 }}>
          <img src={CollageImage} alt="COllage logo" 
          width="30px"
          height="30px" />
          <Typography
            variant="body2"
           
          >
            Ghousiacollege of Engineering Ramanagara
          </Typography>
        </Box>
               <hr style={{ transform: "scaleY(0.3)"}} />
            <Typography variant="body2"sx={{mt:2, fontWeight: "bold",
             "&:hover":{
        color:"RoyalBlue",
        textDecoration:"underline"
    }
}}>Microsoft Word</Typography>

     
        <Box sx={{ display: "flex", gap: 2 ,mt:2}}>
          <img src={CollageImage} alt="COllage logo"  width="30px"
          height="30px" />
          <Typography
            variant="body2"
          
           
          >
             Ghousiacollege of Engineering Ramanagara
          </Typography>
        </Box>
        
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
          Show all 28 skills
          <EastIcon />
        </Typography>
      </CardActions>
    </Card>
  );
}
