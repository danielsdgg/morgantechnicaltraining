import type { Metadata } from "next";
import CampusCourse from "@/components/CampusCourse";

// Draft topics: confirm with the tutor before publishing
const course = {
  "slug": "graphics-design",
  "h1": "Graphic design course in Kikuyu",
  "description": "Graphic design classes in Kikuyu, Kiambu: CorelDRAW, Adobe Illustrator and Photoshop. 6 weeks, KES 10,500, or KES 3,500 per topic.",
  "about": "Learn CorelDRAW, Adobe Illustrator and Photoshop for posters, logos, business cards and social media designs.",
  "fee": 10500,
  "duration": "6 weeks",
  "iso": "P6W",
  "topics": [
    [
      "CorelDRAW (2 weeks)",
      "Layouts, vector shapes, posters, flyers and print-ready business cards."
    ],
    [
      "Adobe Illustrator (2 weeks)",
      "Logo design, vector illustration, typography and brand artwork."
    ],
    [
      "Adobe Photoshop (2 weeks)",
      "Photo editing, retouching, layers and social media graphics."
    ]
  ],
  "faqs": [
    [
      "Can I take only one topic?",
      "Each topic takes 2 weeks and costs KES 3,500. Contact us to arrange a single topic."
    ]
  ]
};

export const metadata: Metadata = {
  title: "Graphic Design Course in Kikuyu | CorelDRAW, Photoshop",
  description: course.description,
  alternates: { canonical: "/courses/graphics-design/" },
};

export default function Page() {
  return <CampusCourse {...course} />;
}
