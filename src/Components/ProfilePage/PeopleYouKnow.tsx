import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import PersonImage from "../../assets/PersonImage.png";

import LinesEllipsis from "react-lines-ellipsis";
import PersonAddAltTwoToneIcon from "@mui/icons-material/PersonAddAltTwoTone";
export default function PeopleYouknow() {
  const expanded = false;

  const text = " Arus Info Pvt Ltd-Full Stack Developer";
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        width: "100%",
      }}
    >
      {/* Profile Language Card */}
      <Card sx={{ flex: "1 1 250px", marginBottom: "5px" }}>
        <CardContent sx={{ padding: "20px" }}>
          <Typography variant="body2" sx={{ fontWeight: "bold" }}>
            People you may Knowing
          </Typography>

          <Typography
            sx={{ color: "grey", fontSize: "15px", display: "flex", gap: 1 }}
          >
            From your company
          </Typography>
          <br></br>

          <Box sx={{ display: "flex", gap: 2 }}>
            <img src={PersonImage} alt="person image" />
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="subtitle1">Ranjini</Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", flexWrap: "wrap" }}
              ></Typography>
              <Typography
                component="div"
                sx={{
                  color: "grey",
                  fontSize: "15px",
                  display: "flex",
                  gap: 1,
                }}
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
              <PersonAddAltTwoToneIcon /> Connect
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
            <img src={PersonImage} alt="person image" />
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="subtitle1">Ranjini</Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", flexWrap: "wrap" }}
              ></Typography>
              <Typography
                component="div"
                sx={{
                  color: "grey",
                  fontSize: "15px",
                  display: "flex",
                  gap: 1,
                }}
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
              <PersonAddAltTwoToneIcon /> Connect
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
            <img src={PersonImage} alt="person image" />
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="subtitle1">Ranjini</Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", flexWrap: "wrap" }}
              ></Typography>
              <Typography
                component="div"
                sx={{
                  color: "grey",
                  fontSize: "15px",
                  display: "flex",
                  gap: 1,
                }}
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
              <PersonAddAltTwoToneIcon /> Connect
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
