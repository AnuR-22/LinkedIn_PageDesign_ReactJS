import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import EastIcon from "@mui/icons-material/East";
import Typography from "@mui/material/Typography";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import BarChartIcon from "@mui/icons-material/BarChart";
import SearchIcon from "@mui/icons-material/Search";
import { Box } from "@mui/material";

export default function AnalyticsDetails() {
  return (
    <Card sx={{ width: "100%" }}>
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Analytics
        </Typography>
        <Typography
          sx={{ color: "grey", fontSize: "15px", display: "flex", gap: 1 }}
        >
          <VisibilityIcon />
          Private to you
        </Typography>
        <br></br>

        <Box sx={{ display: "flex", gap: 4 }}>
          {/* Profile Views */}
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PeopleAltIcon color="action" />
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: "bold",
                  color: "DarkSlateGrey",
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: "RoyalBlue",
                    textDecoration: "underline",
                  },
                }}
              >
                219 profile views
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Discover who's viewed your profile
            </Typography>
          </Box>

          {/* Post Impressions */}
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <BarChartIcon color="action" />
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: "bold",
                  color: "DarkSlateGrey",
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: "RoyalBlue",
                    textDecoration: "underline",
                  },
                }}
              >
                89 post impressions
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Check out who's engaging with your posts
            </Typography>
          </Box>

          {/* Search Appearances */}
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <SearchIcon color="action" />
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: "bold",
                  color: "DarkSlateGrey",
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: "RoyalBlue",
                    textDecoration: "underline",
                  },
                }}
              >
                14 search appearances
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              See how often you appear in search
            </Typography>
          </Box>
        </Box>
      </CardContent>
      <hr style={{ transform: "scaleY(0.2)"}} />
      

      <CardActions sx={{ justifyContent: "center" ,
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
          Show all Analystics
          <EastIcon />
        </Typography>
      </CardActions>
    </Card>
  );
}
