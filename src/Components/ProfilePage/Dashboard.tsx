import ProfileLanguage from "../ProfilePage/ProfileLanguage";
import { Box, Grid } from "@mui/material";
import SBIPromoted from "../ProfilePage/SBIPromoted";
import ProfileViewers from "../ProfilePage/ProfileViewers";
import ProfileCard from "./ProfileCard";
import AnalyticsDetails from "./AnalyticsDetails";
import Aboutdetails from "./Aboutdetails";
import ActivityDetails from "./ActivityDetails";
import ExperienceDetails from "./ExperienceDetails";
import EducationDetails from "./EducationDetails";
import SkillsDetails from "./SkillsDetaisl";
import InterestsDetails from "./InterestsDetails";
import PeopleYouKnow from "./PeopleYouKnow";
import YouMightlike from "./YouMightlike";
import HiringImage from "../../assets/HiringImage.png";

export default function Dashboard() {
  return (
    <Grid container spacing={1} mt={8}>
      <Grid size={{ lg: 8, xs: 12 }}>
        <Box mb={2}>
          <ProfileCard />
        </Box>

        {/* Analytics */}
        <Box mb={2}>
          <AnalyticsDetails />
        </Box>

        {/* //about */}
        <Box mb={2}>
          <Aboutdetails />
        </Box>
        {/* ActivityDetails */}
        <Box mb={2}>
          <ActivityDetails />
        </Box>
        {/* Experience */}
        <Box mb={2}>
          <ExperienceDetails />
        </Box>

        {/* Education */}
        <Box mb={2}>
          <EducationDetails />
        </Box>

        {/* Skills*/}
        <Box mb={2}>
          <SkillsDetails />
        </Box>
        {/*Interests*/}
        <Box mb={2}>
          <InterestsDetails />
        </Box>
      </Grid>

      <Grid size={{ lg: 4, xs: 12 }}>
        <ProfileLanguage />
        <SBIPromoted />
        <ProfileViewers />
        <PeopleYouKnow />
        <YouMightlike />
        <img src={HiringImage} alt="Hiring Image" height="8%" width="100%" />
      </Grid>
    </Grid>
  );
}
