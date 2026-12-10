import {
  Boxes,
  Waypoints,
  ScrollText,
  Gauge,
  Siren,
  LayoutDashboard,
  History,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import registryImg from "@/assets/API & Service Registry.png";
import endpointsImg from "@/assets/Endpoint Management.png";
import recordsImg from "@/assets/Request & Event Records.png";
import metricsImg from "@/assets/Performance Metrics Management.png";
import incidentsImg from "@/assets/Incident Tracking.png";
import dashboardsImg from "@/assets/Observability Dashboards.png";
import historyImg from "@/assets/Historical Performance Reporting.png";
import accessImg from "@/assets/Access Control & Audit Management.png";

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  size: "lg" | "md" | "sm";
};

export const features: Feature[] = [
  {
    icon: Boxes,
    title: "API & Service Registry",
    image: registryImg,
    size: "lg",
    description:
      "Maintain one structured inventory of every API, application and service your teams own, with clear ownership and environment details.",
  },
  {
    icon: Waypoints,
    title: "Endpoint Management",
    image: endpointsImg,
    size: "md",
    description:
      "Organize endpoints by method, version and environment so every route is documented and easy to find.",
  },
  {
    icon: ScrollText,
    title: "Request & Event Records",
    image: recordsImg,
    size: "md",
    description:
      "Keep organized records of request activity and service events for review and later reference.",
  },
  {
    icon: Gauge,
    title: "Performance Metrics Management",
    image: metricsImg,
    size: "sm",
    description:
      "Store and review latency, throughput and error observations in a consistent format.",
  },
  {
    icon: Siren,
    title: "Incident Tracking",
    image: incidentsImg,
    size: "sm",
    description: "Log incidents, assign severity and follow each one from open to resolved.",
  },
  {
    icon: LayoutDashboard,
    title: "Observability Dashboards",
    image: dashboardsImg,
    size: "sm",
    description:
      "Review recorded performance and reliability information through clear visual dashboards.",
  },
  {
    icon: History,
    title: "Historical Performance Reporting",
    image: historyImg,
    size: "md",
    description:
      "Compare performance records across weeks and months and generate reports for stakeholders.",
  },
  {
    icon: ShieldCheck,
    title: "Access Control & Audit Management",
    image: accessImg,
    size: "md",
    description:
      "Define roles and permissions, and keep an audit trail of who changed what, and when.",
  },
];

export const workflow = [
  {
    step: "01",
    title: "Register APIs and Services",
    text: "Add your applications, services and APIs to a central registry with owners and descriptions.",
  },
  {
    step: "02",
    title: "Organize Endpoints and Environments",
    text: "Structure endpoints by version and environment, including development, staging and production.",
  },
  {
    step: "03",
    title: "Maintain Request and Event Records",
    text: "Record request activity and service events in a consistent, searchable format.",
  },
  {
    step: "04",
    title: "Review Performance Observations",
    text: "Review latency, availability and error observations against the records you maintain.",
  },
  {
    step: "05",
    title: "Track Incidents and Generate Reports",
    text: "Log incidents, follow them to resolution and produce historical performance reports.",
  },
];
