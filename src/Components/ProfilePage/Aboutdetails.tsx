import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditIcons from "../../Icons/EditIcons";
import LinesEllipsis from "react-lines-ellipsis";
import { useState } from "react";


export default function BasicCard() {
  const [expanded, setExpanded] = useState(false);
  const text = `Looking forward to pursuing a very challenging career and contributing my very best to the organization I work for, which would bring about alignment of personal as well as organizational goals.
My technical skills
1. JAVA:
* Good in method Overloading and Overriding.
* Strong in writing Polymorphism, Encapsulation, Abstraction programs.
* Strong in Has-a and Is-a Relationship concepts.
* Knowing the concepts of Singleton class and JavaBean Class.
* Good in Collection topic such as List, Queue, Set.
* Good in Map concepts, Thread Concepts.
* Finally Proficient in Oops Concepts

2. SQL:
* Good in Retrieving the Data from the Database.
* Good in Writing Subqueries.
* Learning the Joins concepts.
* Good in DDL, DML, DTL, DCL and DQL

3. Web Technology:
* Basic HTML and CSS, Good Knowledge on HTML attributes and tags.
* Good understanding of CSS properties and values.

4. HIBERNATE:
* Strong in Hibernate Components.
* Good knowledge in writing a Hibernate Query language (HQL) and Criteria.
* Good at Relationship One to One, One to many and Many to Many.

ADDITIONAL SKILLS:
* Proficient in Microsoft Office: Word, Excel, PowerPoint.
* Proficient in Eclipse.
* Learning Oracle and MySQL.
* Development tools known: Visual Studio Code, Notepad++.
* HTML 5, CSS 3.

CERTIFICATES:
JAVA FULL STACK DEVELOPMENT completed in JSPIDER Basavanagudi.
React JS completed in VTech Integrated solution.

GitHub: https://github.com/AnuR-22/HTML-CSS-Project.git
`;
  return (
   
        <Card sx={{ width: "100%" }}>
          <CardContent sx={{ display: "flex" }}>
            <Typography gutterBottom variant="h5" component="div">
              About
            </Typography>
            <EditIcons />
          </CardContent>
          <Typography
            gutterBottom
            variant="body2"
            component="div"
            sx={{ margin: "0 20px 0 20px" }}
          >
            {expanded ? (
              text
            ) : (
              <LinesEllipsis
                text={text}
                maxLine="3"
                ellipsis="..."
                trimRight
                basedOn="letters"
              />
            )}
          </Typography>

          <CardActions>
            <Button
              onClick={() => setExpanded(!expanded)}
              sx={{ mt: 1, fontSize: "13px" }}
            >
              {expanded ? "see less" : "see More"}
            </Button>
          </CardActions>
        </Card>
    
  );
}
