import { Code2, Workflow, UserCog, LineChart, Briefcase } from "lucide-react";
import avatar15 from "@/assets/15.png";
import avatar16 from "@/assets/16.png";
import avatar17 from "@/assets/17.png";

export const audiences = [
  {
    icon: Code2,
    title: "API Engineers & Backend Developers",
    text: "Keep endpoints, versions and request records documented in one place.",
  },
  {
    icon: Workflow,
    title: "Platform Engineering & DevOps Teams",
    text: "Review service reliability and performance across environments.",
  },
  {
    icon: UserCog,
    title: "Service Owners",
    text: "Understand how the services you own are performing over time.",
  },
  {
    icon: LineChart,
    title: "Operations Analysts",
    text: "Analyze recorded metrics, error trends and incident history.",
  },
  {
    icon: Briefcase,
    title: "Technology Managers",
    text: "Get clear reports on API infrastructure health for planning.",
  },
];

export const testimonials = [
  {
    name: "Ayesha Raman",
    role: "Platform Engineering Lead",
    company: "Northwind Logistics",
    initials: "AR",
    avatar: avatar15,
    quote:
      "Tervoiq gave our platform team a single place to see every API, endpoint and incident. Reviews that used to take a week now take an afternoon.",
  },
  {
    name: "Daniel Okafor",
    role: "Backend Engineer",
    company: "Arclight Payments",
    initials: "DO",
    avatar: avatar16,
    quote:
      "Recording latency and error observations in one consistent format changed how we talk about reliability. We can finally compare like with like.",
  },
  {
    name: "Mei Lin Tan",
    role: "Engineering Manager",
    company: "Meridian Health",
    initials: "MT",
    avatar: avatar17,
    quote:
      "The incident history and historical reporting are exactly what our managers needed: clear, structured and easy to share with stakeholders.",
  },
];

export const articles = [
  {
    category: "Performance",
    title: "Understanding API Performance",
    excerpt: "What latency percentiles really tell you, and how to record them consistently.",
    date: "Sample article",
    read: "6 min",
  },
  {
    category: "Reliability",
    title: "Managing API Error Trends",
    excerpt: "Grouping error observations by endpoint and status to spot recurring problems.",
    date: "Sample article",
    read: "5 min",
  },
  {
    category: "Practice",
    title: "Improving Observability Practices",
    excerpt: "Building a shared vocabulary for services, endpoints and incidents across teams.",
    date: "Sample article",
    read: "7 min",
  },
  {
    category: "Governance",
    title: "Why API Inventories Matter",
    excerpt: "An up-to-date registry is the foundation of every reliable API program.",
    date: "Sample article",
    read: "4 min",
  },
  {
    category: "Incidents",
    title: "Writing Useful Incident Records",
    excerpt: "The fields that make incident history valuable months later.",
    date: "Sample article",
    read: "5 min",
  },
  {
    category: "Reporting",
    title: "Reporting Performance to Stakeholders",
    excerpt: "Turning historical performance records into decisions.",
    date: "Sample article",
    read: "6 min",
  },
];
