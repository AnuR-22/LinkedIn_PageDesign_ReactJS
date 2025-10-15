
import MuiTimeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { Typography } from '@mui/material';

export default function Timeline() {
  return (
       <MuiTimeline >
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{minWidth:"200%"}} >
        <Typography variant="subtitle1" sx={{
          fontSize:"15px",
          fontWeight:"bold",
            "&:hover":{
        color:"RoyalBlue",
        textDecoration:"underline"
    }

          }}>
        Full-Stack Developer
        </Typography>
      <Typography variant="body2" sx={{color:"grey"}}>
         Jul 2025 - Jul 2025 . 1mo
        </Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{minWidth:"200%"}}>
      <Typography variant="subtitle1" sx={{
        fontSize:"15px",
        fontWeight:"bold",
          "&:hover":{
        color:"RoyalBlue",
        textDecoration:"underline"
    }

        }}>
        Trainee Engineering
        </Typography>
        
         <Typography variant="body2" sx={{color:"grey"}}>
         Jun 2024 - Jul 2025 . 1yr
        </Typography>
         
          </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent sx={{minWidth:"200%"}}>
      <Typography variant="subtitle1" sx={{
        fontSize:"15px",
        fontWeight:"bold",
          "&:hover":{
        color:"RoyalBlue",
        textDecoration:"underline"
    }

        }}>
       Associate Trainee Engineer
        </Typography>
        
             <Typography variant="body2" sx={{color:"grey"}}>
         Apr 2024 - Jun 2024 . 3mo
        </Typography>
        
         </TimelineContent>
      </TimelineItem>
       </MuiTimeline>
  );
}
