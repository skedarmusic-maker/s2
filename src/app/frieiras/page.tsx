import { Metadata } from "next";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
    title: "Tratamento de Frieiras | Simone Militz",
    description: "Cuidados especializados para frieiras e infecções fúngicas entre os dedos dos pés.",
    alternates: {
        canonical: "/frieiras/",
    }
};

export default function FrieirasPage() {
    return (
        <main className="container px-4 py-24 mx-auto text-center space-y-8 min-h-[60vh] flex flex-col justify-center items-center">
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900">
                Tratamento de Frieiras
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
                Esta página está sendo atualizada com informações detalhadas sobre nossos tratamentos.
                Para agendamento imediato, entre em contato via WhatsApp.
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
