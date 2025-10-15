import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import PersonImage from "../../assets/PersonImage.png";
import Companylogo from "../../assets/Companylogo.png"
import AddSharpIcon from '@mui/icons-material/AddSharp';
 
export default function YouMightlike() {
  

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        width: "100%",
        top:"2px"
      }}
    >
    
      <Card sx={{ flex: "1 1 250px", marginBottom: "5px" }}>
        <CardContent sx={{ padding: "20px" }}>
          <Typography variant="body2" sx={{ fontWeight: "bold" }}>
            You might like
          </Typography>

          <Typography
            sx={{ color: "grey", fontSize: "15px", display: "flex", gap: 1 }}
          >
            Pages for you
          </Typography>
          <br></br>

          <Box sx={{ display: "flex", gap: 2 }}>
            <img src={Companylogo} alt="Company Image " />
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="subtitle1">Arus Info</Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", flexWrap: "wrap" }}
              ></Typography>
               <Typography variant="body2" sx={{color:"grey"}}>
              12,37,784 followers
                </Typography>
                <Typography variant="body2" sx={{ gap:1,display:"flex",color:"grey"}}>
                 <img src={PersonImage} alt="person Image" width="30px"/>  1 connection works here
                </Typography>
              
            </Box>
          </Box>

          <Box sx={{ margin: "5px 0 2px 50px" }}>
            <Button
              variant="outlined"
              sx={{
                width: "50%",
                borderRadius: "30px",
                color: "grey",
                border: "1px solid rgb(0, 0, 0)",
                textTransform: "none",
                marginLeft: "15px",
              }}
            >
              <AddSharpIcon/> Follow
            </Button>
          </Box>

          <hr
            style={{
              transform: "scaleY(0.3)",
              margin: "10px 2px 0 2px",
            }}
          ></hr>
          <br></br>
          <Box sx={{ display: "flex", gap: 2 }}>
            <img src={Companylogo} alt="Company Image " />
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="subtitle1">Arus Info</Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", flexWrap: "wrap" }}
              ></Typography>
               <Typography variant="body2" sx={{color:"grey"}}>
              12,37,784 followers
                </Typography>
                <Typography variant="body2" sx={{ gap:1,display:"flex",color:"grey"}}>
                 <img src={PersonImage} alt="person Image" width="30px"/>  1 connection works here
                </Typography>
              
            </Box>
          </Box>

          <Box sx={{ margin: "5px 0 2px 50px" }}>
            <Button
              variant="outlined"
              sx={{
                width: "50%",
                borderRadius: "30px",
                color: "grey",
                border: "1px solid rgb(0, 0, 0)",
                textTransform: "none",
                marginLeft: "15px",
              }}
            >
              <AddSharpIcon/> Follow
            </Button>
          </Box>

          <hr
            style={{
              transform: "scaleY(0.3)",
              margin: "10px 2px 0 2px",
            }}
          ></hr>
         
          <br></br>
          <Box sx={{ display: "flex", gap: 2 }}>
            <img src={Companylogo} alt="Company Image " />
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="subtitle1">Arus Info</Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", flexWrap: "wrap" }}
              ></Typography>
               <Typography variant="body2" sx={{color:"grey"}}>
              12,37,784 followers
                </Typography>
                <Typography variant="body2" sx={{ gap:1,display:"flex",color:"grey"}}>
                 <img src={PersonImage} alt="person Image" width="30px"/>  1 connection works here
                </Typography>
              
            </Box>
          </Box>

          <Box sx={{ margin: "5px 0 2px 50px" }}>
            <Button
              variant="outlined"
              sx={{
                width: "50%",
                borderRadius: "30px",
                color: "grey",
                border: "1px solid rgb(0, 0, 0)",
                textTransform: "none",
                marginLeft: "15px",
              }}
            >
              <AddSharpIcon/> Follow
            </Button>
          </Box>

        
          <br></br>
          
          
        </CardContent>
        <Box>
            <hr style={{ transform: "scaleY(0.2)" }} />
          </Box>

          <CardActions sx={{ justifyContent: "center", margin: "auto" }}>
            <Typography
              variant="body2"
              fontWeight="bold"
              color="DarkSlateGrey"
              display="flex"
              mb="0"
            >
              Show all
            </Typography>
            </CardActions>
      </Card>
    </Box>
  );
}
