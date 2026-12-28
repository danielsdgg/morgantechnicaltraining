import type { Metadata } from "next";
import CampusCourse from "@/components/CampusCourse";

// Draft topics: confirm with the tutor before publishing
const course = {
  "slug": "cad-systems",
  "h1": "AutoCAD and ArchiCAD course in Kikuyu",
  "description": "AutoCAD and ArchiCAD training in Kikuyu, Kiambu. Learn computer-aided drafting and building design. 2 weeks, KES 8,500.",
  "about": "Practical CAD training for students and professionals in architecture, construction and engineering.",
  "fee": 8500,
  "duration": "2 weeks",
  "iso": "P2W",
  "topics": [
    [
      "2D drafting with AutoCAD",
      "Draw, edit, layer and dimension accurate technical drawings."
    ],
    [
      "Building design with ArchiCAD",
      "Create floor plans, walls, roofs, sections and 3D models."
    ],
    [
      "Drawing presentation",
      "Set scales and layouts, then export and print your drawings."
    ]
  ],
  "faqs": [
    [
      "Can I pay in installments?",
      "No, the CAD course has no installment plan."
    ]
  ]
};

export const metadata: Metadata = {
  title: "AutoCAD and ArchiCAD Course in Kikuyu | 2 Weeks",
  description: course.description,
  alternates: { canonical: "/courses/cad-systems/" },
};

export default function Page() {
  return <CampusCourse {...course} />;
}
