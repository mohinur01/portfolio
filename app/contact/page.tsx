import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Nur Yusufjanova about internships in data science, analytics, and research."
};

export default function ContactPage() {
  return <ContactCTA standalone />;
}
