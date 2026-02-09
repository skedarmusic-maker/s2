import { Metadata } from "next";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
    title: "Laserterapia para Pés | Simone Militz",
    description: "Tratamento com laserterapia para micoses, cicatrização e inflamações nos pés.",
    robots: {
        index: false,
        follow: true,
    },
    alternates: {
        canonical: "/laserterapia/",
    }
};

export default function LaserterepiaPage() {
    return (
        <main className="container px-4 py-24 mx-auto text-center space-y-8 min-h-[60vh] flex flex-col justify-center items-center">
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900">
                Laserterapia
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
                Tecnologia avançada para tratamento rápido e indolor de patologias podológicas.
            </p>
            <a
                href="https://wa.me/5511992299294"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-primary text-white h-14 px-8 text-lg font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/20"
            >
                <MessageCircle className="mr-2 h-5 w-5" />
                Agendar Avaliação
            </a>
        </main>
    );
}
