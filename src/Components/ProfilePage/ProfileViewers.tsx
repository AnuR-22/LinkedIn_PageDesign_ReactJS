import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BlureProfile from "../../AvatharDesign/BlureAvatar";
import LinesEllipsis from "react-lines-ellipsis";

export default function ProfileViewers() {
  const expanded= false;

  const text =
    "Human Resources Specialist at Antent with over 10 years of experience in corporate HR operations.";
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        width: "100%",
      }}
    >
    
      <Card sx={{ flex: "1 1 250px", marginBottom: "5px" }}>
        <CardContent sx={{ padding: "20px" }}>
          <Typography variant="body2"  fontWeight="bold">Who your viewes also viewed</Typography>

          <Typography
            sx={{ color: "grey", fontSize: "15px", display: "flex", gap: 1 }}
          >
            <VisibilityIcon />
            Private to you
          </Typography>
          <br></br>
          <Box sx={{ display: "flex", gap: 2 }}>
            <BlureProfile />
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: "bold", flexWrap: "wrap" }}
            >
              {" "}
              {expanded ? (
                text
              ) : (
                <LinesEllipsis
                  text={text}
                  maxLine="2"
                  ellipsis="..."
                  trimRight
                  basedOn="letters"
                />
              )}
            </Typography>
          </Box>

          <Box sx={{ margin: "5px 0 2px 8px" }}>
            <Button
              variant="outlined"
              sx={{
                width: "20px",
                borderRadius: "30px",
                color: "grey",
                border: "1px solid rgb(0, 0, 0)",
                textTransform: "none",
                marginLeft: "15px",
              }}
            >
              View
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
            <BlureProfile />
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: "bold", flexWrap: "wrap" }}
            >
              {" "}
              {expanded ? (
                text
              ) : (
                <LinesEllipsis
                  text={text}
                  maxLine="2"
                  ellipsis="..."
                  trimRight
                  basedOn="letters"
                />
              )}
            </Typography>
          </Box>

          <Box sx={{ margin: "5px 0 2px 8px" }}>
            <Button
              variant="outlined"
              sx={{
                width: "20px",
                borderRadius: "30px",
                color: "grey",
                border: "1px solid rgb(0, 0, 0)",
                textTransform: "none",
                marginLeft: "15px",
              }}
            >
              View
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
            <BlureProfile />
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: "bold", flexWrap: "wrap" }}
            >
              {" "}
              {expanded ? (
                text
              ) : (
                <LinesEllipsis
                  text={text}
                  maxLine="2"
                  ellipsis="..."
                  trimRight
                  basedOn="letters"
                />
              )}
            </Typography>
          </Box>

          <Box sx={{ margin: "5px 0 2px 8px" }}>
            <Button
              variant="outlined"
              sx={{
                width: "20px",
                borderRadius: "30px",
                color: "grey",
                border: "1px solid rgb(0, 0, 0)",
                textTransform: "none",
                marginLeft: "15px",
              }}
            >
              View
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
            <BlureProfile />
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: "bold", flexWrap: "wrap" }}
            >
              {" "}
              {expanded ? (
                text
              ) : (
                <LinesEllipsis
                  text={text}
                  maxLine="2"
                  ellipsis="..."
                  trimRight
                  basedOn="letters"
                />
              )}
            </Typography>
          </Box>

          <Box sx={{ margin: "5px 0 2px 8px" }}>
            <Button
              variant="outlined"
              sx={{
                width: "20px",
                borderRadius: "30px",
                color: "grey",
                border: "1px solid rgb(0, 0, 0)",
                textTransform: "none",
                marginLeft: "15px",
              }}
            >
              View
            </Button>
          </Box>
      
        </CardContent>
      </Card>
    </Box>
  );
}
