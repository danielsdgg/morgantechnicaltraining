import type { Metadata } from "next";
import CampusCourse from "@/components/CampusCourse";

// Draft topics: confirm with the tutor before publishing
const course = {
  "slug": "spss",
  "h1": "SPSS data analysis course in Kikuyu",
  "description": "SPSS classes in Kikuyu, Kiambu for research projects and data analysis. Data entry, statistics and interpreting results. 2 weeks, KES 6,500.",
  "about": "Learn the Statistical Package for the Social Sciences (SPSS) for research projects, dissertations and reports.",
  "fee": 6500,
  "duration": "2 weeks",
  "iso": "P2W",
  "topics": [
    [
      "Data entry and preparation",
      "Define variables, enter data and clean your dataset."
    ],
    [
      "Statistical analysis",
      "Frequencies, averages, cross-tabulation, correlation and regression."
    ],
    [
      "Results and reporting",
      "Create charts and tables, and explain what the results mean."
    ]
  ],
  "faqs": [
    [
      "Can I pay in installments?",
      "No, the SPSS course has no installment plan."
    ]
  ]
};

export const metadata: Metadata = {
  title: "SPSS Training in Kikuyu | Data Analysis Course",
  description: course.description,
  alternates: { canonical: "/courses/spss/" },
};

export default function Page() {
  return <CampusCourse {...course} />;
}
