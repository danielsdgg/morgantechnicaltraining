import type { Metadata } from "next";
import TechCourse, { type Course } from "@/components/TechCourse";

// Draft course content: confirm with the tutor before publishing
const course: Course = {
 "name": "Data Science",
 "path": "/data-science-online-course/",
 "theme": "data",
 "headline": "Online data science course in Kenya for beginners",
 "intro": "Turn raw data into clear decisions. Learn Python, SQL, data analysis and Power BI in 2 months of live classes.",
 "description": "Beginner data science course online in Kenya. Learn Python, pandas, SQL, data analysis and Power BI in live classes. 2 months, KES 36,000.",
 "overview": [
  "Data science is the practice of collecting, cleaning and studying data to answer real questions.",
  "This introductory course takes you from your first line of Python to a finished analysis you can explain to others."
 ],
 "tools": [
  "Python",
  "pandas",
  "NumPy",
  "SQL",
  "Power BI",
  "Excel",
  "Statistics",
  "GitHub"
 ],
 "weeks": [
  [
   "Weeks 1\u20132",
   "Python foundations",
   "Variables, data types, conditions, loops, functions, lists and dictionaries."
  ],
  [
   "Weeks 3\u20134",
   "Data cleaning and analysis",
   "Load files, handle missing values, explore with pandas and use basic statistics."
  ],
  [
   "Weeks 5\u20136",
   "SQL and databases",
   "Select, filter, sort, join and group data to answer questions."
  ],
  [
   "Week 7",
   "Visualisation with Power BI",
   "Choose the right chart and build an interactive dashboard."
  ],
  [
   "Week 8",
   "Capstone project",
   "Analyse a real-world dataset and present your findings."
  ]
 ],
 "skills": [
  [
   "Programming",
   "Write Python to automate repetitive data tasks."
  ],
  [
   "Analysis",
   "Find patterns, trends and unusual values."
  ],
  [
   "Querying",
   "Pull the exact data you need with SQL."
  ],
  [
   "Storytelling",
   "Present insights with charts and dashboards."
  ]
 ],
 "audience": [
  [
   "School leavers",
   "Explore a data career before further study."
  ],
  [
   "Students",
   "Strengthen research and project work."
  ],
  [
   "Professionals",
   "Make better use of data at work."
  ],
  [
   "Business owners",
   "Understand sales and customer records."
  ]
 ],
 "careers": [
  [
   "Data analyst",
   "Report on performance and trends."
  ],
  [
   "BI assistant",
   "Maintain dashboards and reports."
  ],
  [
   "Research assistant",
   "Organise and analyse study data."
  ],
  [
   "Data scientist",
   "A longer-term goal with advanced study."
  ]
 ],
 "faqs": [
  [
   "Do I need to be good at mathematics?",
   "Basic school mathematics is a helpful start. Statistics is introduced as you go."
  ]
 ]
};

export const metadata: Metadata = {
  title: "Data Science Course Online in Kenya for Beginners",
  description: course.description,
  keywords: ["data science course in Kenya", "data analytics course Kenya", "Python for data science", "SQL course", "Power BI training Kenya", "online data classes", "data analysis for beginners"],
  alternates: { canonical: course.path },
  openGraph: { title: "Data Science Course Online in Kenya for Beginners", description: course.description, url: course.path },
};

export default function Page() {
  return <TechCourse {...course} />;
}
