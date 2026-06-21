import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mohinur Yusufjanova for data science, machine learning, AI research, and software engineering opportunities."
};

export default function ContactPage() {
  return <ContactCTA standalone />;
}
