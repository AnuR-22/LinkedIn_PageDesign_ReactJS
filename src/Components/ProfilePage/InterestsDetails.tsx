import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditIcons from "../../Icons/EditIcons";
import AddSharpIcon from "@mui/icons-material/AddSharp";
// import CollageImage from "../../assets/Collage.png";
// import { CardActions } from "@mui/material";
// import EastIcon from "@mui/icons-material/East";
import PersonImage from "../../assets/PersonImage.png"
import DoneTwoToneIcon from '@mui/icons-material/DoneTwoTone';
import "../../index.css"
export default function InterestsDetails() {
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
          Interests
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
        <Box className="menuText"sx={{display:"flex",gap:3
        }}>
        <Typography variant="subtitle1" sx={{ transition: "background-color 0.3s ease",
            "&:hover":{
                backgroundColor: "rgba(214, 206, 206, 0.6)",
    color:"green",
    textDecoration:"underline"          
        
            }
        }}>
          Top Voices
        </Typography>
         <Typography variant="subtitle1" sx={{ transition: "background-color 0.3s ease",
            "&:hover":{
                backgroundColor: "rgba(214, 206, 206, 0.6)",
    color:"green",
    textDecoration:"underline"          
        
            }
        }}>
         Companies
        </Typography>
         <Typography variant="subtitle1"sx={{ transition: "background-color 0.3s ease",
            "&:hover":{
                backgroundColor: "rgba(214, 206, 206, 0.6)",
    color:"green",
    textDecoration:"underline"          
        
            }}}>
          Newsletters
        </Typography>
         <Typography variant="subtitle1"sx={{ transition: "background-color 0.3s ease",
            "&:hover":{
                backgroundColor: "rgba(214, 206, 206, 0.6)",
    color:"green",
    textDecoration:"underline"          
        
            }}}>
         Schools
        </Typography>
        </Box>
               <hr style={{ transform: "scaleY(0.3)"}} />
        <Box sx={{ display: "flex", gap: 2,mt:2,mb:2 }}>
          <img src={ PersonImage} alt="COllage logo" 
          width="60px"
          height="60px" />
              <Box sx={{ display:"flex",flexDirection:"column"}}>
          <Typography
            variant="body2"
          sx={{fontWeight:"bold",mt:2
            }}   >
           Pooja Sareen 
          </Typography>
       
        <Typography variant="body2">Cofounder & EIC @Inc42</Typography>
          <Typography variant="body2" sx={{color: "grey" }}>
          Aug 2018-Jul 2022
        </Typography>
        </Box>
        </Box>
       
      
            
     <Button
            variant="outlined"
            sx={{ml:8,borderColor:"black", borderRadius: "30px", textTransform: "none",color:"black" }}
          >
            <DoneTwoToneIcon/>Following
          </Button>
        </CardContent>
    </Card>
  );
}
