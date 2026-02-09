import { Metadata } from "next";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
    title: "Sobre Nós | Simone Militz Podologia",
    description: "Conheça a podóloga Simone Militz, especialista em saúde e cuidado integral dos pés.",
};

export default function SobrePage() {
    return (
        <main className="container px-4 py-24 mx-auto text-center space-y-8 min-h-[60vh] flex flex-col justify-center items-center">
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900">
                Sobre a Simone Militz
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
                Especialista em podologia com foco em atendimento humanizado e técnicas avançadas para a saúde dos seus pés.
            </p>
            <a
                href="https://wa.me/5511992299294"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-primary text-white h-14 px-8 text-lg font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/20"
            >
                <MessageCircle className="mr-2 h-5 w-5" />
                Agendar Consulta
            </a>
        </main>
    );
}
