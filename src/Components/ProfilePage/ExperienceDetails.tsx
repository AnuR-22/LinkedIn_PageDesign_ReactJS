
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import EditIcons from '../../Icons/EditIcons';
import AddSharpIcon from '@mui/icons-material/AddSharp';
import Companylogo from "../../assets/Companylogo.png"
import Timeline from "../Common/TimelineDesign";



export default function ExperienceDetails() {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Box sx={{display:"flex"}}>
        <Typography gutterBottom variant="h5" component="div" sx={{ flexGrow: 1 }}>
               Experience
              </Typography>
               <Button
                sx={{
                 marginRight:"20px",
                  color:"black",
              height:"30px",
              width:"125px",
              marginLeft:"50%"
               
                }}
              >
              <AddSharpIcon/>
              </Button>
                  <Box sx={{marginRight:"80px"}}>  
                 <EditIcons/>
                 </Box>

                 </Box>
                 <Box sx={{display:"flex" ,gap:2}}>
                 <img src={Companylogo} alt="Company logo" width="50px"/>
        <Typography variant="subtitle1" sx={{
          fontWeight:"bold",
          mt:2,
            "&:hover":{
        color:"RoyalBlue",
        textDecoration:"underline"
    }

          }}>Arus Info</Typography>
        </Box>
      <Typography variant="body2"sx={{ ml:"65px",fontSize:"13px"}}>
        Full-time . 1yr 4 mos
        </Typography>
             <Typography variant="body2" sx={{ml:"65px",color:"grey"}}>
               Banglore
                </Typography>
       <Box sx={{ marginRight:"76%"}}>
          <Timeline/>
       </Box>
      
      </CardContent>
     
    </Card>
  );
}
