import { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import Services from "@/components/Services";

export const metadata: Metadata = {
    title: "Tratamentos Podológicos Especializados | Simone Militz",
    description: "Conheça nossos tratamentos podológicos: unha encravada, onicomicose, frieiras, calosidade, fissuras e mais. Agende sua avaliação",
};

export default function ServicosPage() {
    return (
        <main className="flex min-h-screen flex-col">
            <Services
                title="Tratamentos Podológicos Especializados"
                headingLevel="h1"
                description="Cuidado profissional e humanizado para a saúde dos seus pés. Oferecemos as melhores soluções para cada patologia."
            />
        </main>
    );
}
