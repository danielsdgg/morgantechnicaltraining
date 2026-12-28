import type { Metadata } from "next";
import TechCourse, { type Course } from "@/components/TechCourse";

// Draft course content: confirm with the tutor before publishing
const course: Course = {
 "name": "Cyber Security",
 "path": "/cyber-security-online-course/",
 "theme": "cyber",
 "headline": "Online cyber security course in Kenya for beginners",
 "intro": "Learn how systems are attacked and how to defend them. 2 months of live classes in networking, Linux and ethical hacking.",
 "description": "Beginner cyber security course online in Kenya: networking, Linux, network defence, ethical hacking and incident response. 2 months, KES 36,000.",
 "overview": [
  "Cyber security protects computers, networks and data from theft, damage and unauthorised access.",
  "This introductory course builds your foundations and practises skills in safe lab environments, always legally and with permission."
 ],
 "tools": [
  "Networking",
  "Linux",
  "Firewalls",
  "VPNs",
  "Wireshark",
  "Nmap",
  "Encryption",
  "Incident response"
 ],
 "weeks": [
  [
   "Weeks 1\u20132",
   "Security and networking basics",
   "IP addresses, protocols, common threats, passwords and phishing."
  ],
  [
   "Weeks 3\u20134",
   "Linux and system security",
   "Command line, users, permissions, updates and hardening."
  ],
  [
   "Weeks 5\u20136",
   "Network defence",
   "Firewalls, VPNs, encryption, secure protocols and traffic monitoring."
  ],
  [
   "Week 7",
   "Ethical hacking",
   "Scan and assess practice systems with permission."
  ],
  [
   "Week 8",
   "Incident response project",
   "Investigate a simulated incident and write a report."
  ]
 ],
 "skills": [
  [
   "Threat awareness",
   "Recognise scams, malware and weak settings."
  ],
  [
   "System hardening",
   "Secure computers and user accounts."
  ],
  [
   "Monitoring",
   "Read network traffic and spot warning signs."
  ],
  [
   "Reporting",
   "Explain risks and recommend fixes clearly."
  ]
 ],
 "audience": [
  [
   "School leavers",
   "Start exploring a security career."
  ],
  [
   "IT students",
   "Add practical security knowledge."
  ],
  [
   "IT support staff",
   "Protect the systems you look after."
  ],
  [
   "Curious learners",
   "Learn to stay safe and defend others."
  ]
 ],
 "careers": [
  [
   "Security analyst",
   "Monitor and investigate alerts."
  ],
  [
   "IT support",
   "Apply secure practice daily."
  ],
  [
   "Network assistant",
   "Help maintain protected networks."
  ],
  [
   "Penetration tester",
   "A longer-term goal with advanced study."
  ]
 ],
 "faqs": [
  [
   "Is ethical hacking legal?",
   "Yes, when you have the owner\u2019s permission. The course practises only in authorised labs."
  ]
 ]
};

export const metadata: Metadata = {
  title: "Cyber Security Course Online in Kenya for Beginners",
  description: course.description,
  keywords: ["cyber security course in Kenya", "ethical hacking course Kenya", "network security training", "Linux course", "online cyber security classes", "cyber security for beginners", "information security course"],
  alternates: { canonical: course.path },
  openGraph: { title: "Cyber Security Course Online in Kenya for Beginners", description: course.description, url: course.path },
};

export default function Page() {
  return <TechCourse {...course} />;
}
