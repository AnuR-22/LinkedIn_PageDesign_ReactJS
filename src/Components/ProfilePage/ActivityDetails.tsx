import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditIcons from "../../Icons/EditIcons";
import PostedImag from "../../assets/Postedimag.png"
import EastIcon from "@mui/icons-material/East";
// import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
// import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
// import FavoriteIcon from "@mui/icons-material/Favorite";
import LikeCelebrate from "../../assets/Likecelebrate.png"
export default function ActivityDetails() {
  return (
    
        <Card sx={{ minWidth: 275 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography gutterBottom variant="h5" component="div" sx={{ flexGrow: 1 }}>
                Activity
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  borderRadius: "20px",
                  textTransform: "none",
              height:"30px",
              width:"125px"
               
                }}
              >
                Create a post
              </Button>
              <Box sx={{marginRight:"80px"}}>  
                 <EditIcons/>
                 </Box>
              
            </Box>
           
         

            <Typography variant="body2" sx={{mt:-1,color:" rgba(61, 150, 239, 1)",fontSize:"13px",fontWeight:"bold"}}>
              1414 followers
            </Typography>
            <Box sx={{gap:2,mt:1,}}>
             <Button
                variant="outlined"
                sx={{
                  borderRadius: "20px",
                  textTransform: "none",
              height:"30px",
              width:"80px",
              backgroundColor:"green",
              color:"white"
               
                }}
              >
                Post
              </Button>
               <Button
                variant="outlined"
                sx={{
                  borderRadius: "20px",
                  textTransform: "none",
              height:"30px",
              width:"100px",
              marginLeft:"5px",
              color:"black",
                border: "1px solid rgb(0, 0, 0)",
               
                }}
              >
               Comments
              </Button>
              </Box>
           
                        
             <Typography variant="body2"  component="div" sx={{display:"flex",gap:1,mt:2}} >
              <strong style={{color:"grey",fontSize:"10px"}}>Anu R</strong> 
              <h1 style={{fontSize:"10px"}}>posted this .1mo</h1>
            
            </Typography>
            <Box sx={{display:"flex",gap:2}}>
            <img src={PostedImag} alt="sbi logo" style={{ width: "100px" }} />
           <Typography variant="body2"  component="div" sx={{gap:1,mt:2,display:"flex"}} >
             I’m happy to share that I’m starting a new position as Full Stack Developer at 
             <h1 style={{fontSize:"15px",color:"rgba(61, 150, 239, 1)"}}>Arus Info!</h1>
            
            </Typography>
          
          </Box>
 
          </CardContent>
           {/* <Box sx={{ display: "flex", gap: 1 }}>
      <ThumbUpAltIcon sx={{ color: "#0a66c2" }} />
      <EmojiEmotionsIcon sx={{ color: "#00a400" }} /> 
      <FavoriteIcon sx={{ color: "#f55353" }} />
    </Box> */}
    <Box sx={{ml:2,display:"flex",gap:1,mb:2}}>
    <img src={LikeCelebrate} alt="celebrate like iimage" />
      <Typography color="grey" fontSize="14px">73  </Typography>
     <Box>
      <Typography sx={{color:"grey" ,ml:50 ,fontSize:"14px", gap:"20"}}>47 Comments  </Typography>
    </Box>
    </Box>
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
              Show all Posts
              <EastIcon />
            </Typography>
          </CardActions>
        </Card>
     
  );
}
