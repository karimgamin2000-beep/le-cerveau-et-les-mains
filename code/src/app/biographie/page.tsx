import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { BiographieContent } from "@/components/BiographieContent";

export const metadata: Metadata = {
  title: `Biographie — ${SITE_CONFIG.author} | ${SITE_CONFIG.brandName}`,
  description:
    "Biographie de Karim Konate : étudiant en Computer Science à l'IIT Côte d'Ivoire, fondateur de SoftwareFactory et auteur de Le Cerveau et les Mains (Édition 2027).",
};

export default function BiographiePage() {
  return <BiographieContent />;
}
