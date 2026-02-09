import { Metadata } from "next";
import { MessageCircle, CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Tratamento de Unha Encravada em Santo Amaro",
    description: "Sofre com dor de unha encravada? tratamento rápido e seguro contra a onicocriptose. Consulte em nossa clínica especializada em Santo Amaro.",
    alternates: {
        canonical: "https://simonemilitzpodologa.com.br/unhas-encravadas/",
    },
    openGraph: {
        title: "Tratamento de Unha Encravada em Santo Amaro",
        description: "Sofre com dor de unha encravada? Tratamento especializado e sem dor.",
        url: "https://simonemilitzpodologa.com.br/unhas-encravadas/",
    },
};

export default function UnhaEncravadaPage() {
    return (
        <main className="flex min-h-screen flex-col font-sans">
            {/* Hero Section */}
            <section className="relative flex flex-col items-center justify-center bg-green-50/50 pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
                <div className="container px-4 text-center z-10">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary mb-6">
                        Especialidade Clínica
                    </span>
                    <h1 className="font-heading text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl mb-6">
                        Unhas encravadas
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-slate-600 md:text-xl leading-relaxed">
                        Alívio imediato da dor e tratamento definitivo para onicocriptose com técnicas seguras e minimamente invasivas.
                    </p>
                    <div className="mt-8">
                        <a
                            href="https://wa.me/5511992299294"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                                "inline-flex items-center justify-center rounded-lg text-base font-semibold transition-all hover:scale-105",
                                "bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90",
                                "h-14 px-8 py-3 gap-2"
                            )}
                        >
                            <MessageCircle className="h-5 w-5" />
                            Agendar Avaliação
                        </a>
                    </div>
                </div>
            </section>

            {/* Introduction & Problem */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container px-4 mx-auto max-w-4xl">
                    <h2 className="text-3xl font-heading font-bold text-slate-900 mb-6">O que é a unha encravada?</h2>
                    <div className="prose prose-lg prose-slate text-slate-600">
                        <p>
                            A <strong>unha encravada</strong>, tecnicamente chamada de onicocriptose, ocorre quando a borda da unha cresce e penetra na pele ao redor do dedo. Isso gera uma inflamação dolorosa que, se não tratada, pode evoluir para infecções graves (granulomas).
                        </p>
                        <p className="mt-4">
                            Geralmente causada pelo corte incorreto das unhas, uso de calçados apertados ou traumas, a condição afeta a mobilidade e o bem-estar diário.
                        </p>
                    </div>
                </div>
            </section>

            {/* Symptoms */}
            <section className="py-16 bg-slate-50">
                <div className="container px-4 mx-auto max-w-4xl">
                    <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8 text-center">Sintomas Comuns</h2>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {[
                            { title: "Dor Intensa", desc: "Sensibilidade ao toque e dor pulsante na lateral do dedo." },
                            { title: "Vermelhidão", desc: "Inflamação visível e inchaço na região afetada." },
                            { title: "Secreção", desc: "Presença de pus ou sangramento em casos mais avançados." }
                        ].map((item, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                                <AlertCircle className="h-8 w-8 text-primary mb-4" />
                                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                                <p className="text-slate-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Treatment Process */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container px-4 mx-auto max-w-4xl">
                    <h2 className="text-3xl font-heading font-bold text-slate-900 mb-6">Como funciona o tratamento?</h2>
                    <p className="text-lg text-slate-600 mb-8">
                        Nosso protocolo foca na remoção da espícula (pedaço da unha que fere a pele) de forma indolor e na correção do crescimento (ortoníquia) quando necessário.
                    </p>
                    <ul className="space-y-4">
                        {[
                            "Assepsia completa da região.",
                            "Remoção técnica da espícula (canto da unha).",
                            "Curativo especializado com materiais cicatrizantes.",
                            "Aplicação de órteses (se necessário) para corrigir a curvatura da unha."
                        ].map((step, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                                <span className="text-slate-700 text-lg">{step}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Benefits / Why Choose Us */}
            <section className="py-16 bg-green-900 text-white">
                <div className="container px-4 mx-auto text-center max-w-3xl">
                    <h2 className="text-3xl font-heading font-bold mb-6">Por que tratar com um podólogo?</h2>
                    <p className="text-green-100 text-lg mb-8">
                        Evite "cirurgias caseiras" que pioram a inflamação. O tratamento profissional garante segurança, higiene esterilizada e resolve o problema na raiz.
                    </p>
                    <a
                        href="https://wa.me/5511992299294"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full bg-white text-green-900 font-bold h-12 px-8 py-3 hover:bg-green-50 transition-colors"
                    >
                        <MessageCircle className="h-5 w-5 mr-2" />
                        Falar com Especialista
                    </a>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 md:py-24 bg-slate-50">
                <div className="container px-4 mx-auto max-w-3xl">
                    <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8 text-center">Dúvidas Frequentes</h2>
                    <div className="space-y-4">
                        <details className="group bg-white p-6 rounded-lg border border-slate-200">
                            <summary className="flex cursor-pointer items-center justify-between font-medium text-slate-900">
                                O procedimento dói?
                                <span className="transition group-open:rotate-180">
                                    <ArrowRight className="h-4 w-4 rotate-90" />
                                </span>
                            </summary>
                            <p className="mt-4 text-slate-600 leading-relaxed">
                                A maioria dos pacientes relata alívio imediato após a remoção da espícula. Utilizamos técnicas delicadas para minimizar qualquer desconforto.
                            </p>
                        </details>
                        <details className="group bg-white p-6 rounded-lg border border-slate-200">
                            <summary className="flex cursor-pointer items-center justify-between font-medium text-slate-900">
                                Quantas sessões são necessárias?
                                <span className="transition group-open:rotate-180">
                                    <ArrowRight className="h-4 w-4 rotate-90" />
                                </span>
                            </summary>
                            <p className="mt-4 text-slate-600 leading-relaxed">
                                Depende da gravidade. Em muitos casos, uma única sessão resolve a dor aguda, mas o acompanhamento é ideal para evitar recidivas.
                            </p>
                        </details>
                    </div>
                </div>
            </section>

            {/* Local Info */}
            <section className="py-16 bg-green-50/50">
                <div className="container px-4 mx-auto max-w-3xl text-center">
                    <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">
                        Tratamento profissional para unha encravada em Santo Amaro
                    </h2>
                    <p className="text-lg text-slate-700 leading-relaxed">
                        Nossa clínica oferece podologia especializada com fácil acesso para moradores da Zona Sul.
                        Se você busca um tratamento seguro e definitivo em Santo Amaro, agende sua avaliação e
                        cuide da saúde dos seus pés com quem entende do assunto.
                    </p>
                </div>
            </section>

            {/* Internal Links */}
            <section className="py-16 bg-white border-t border-slate-100">
                <div className="container px-4 mx-auto max-w-4xl">
                    <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6">Outros tratamentos podológicos</h2>
                    <nav aria-label="Outros tratamentos">
                        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-lg">
                            <li>
                                <Link href="/onicomicose-micose-de-unha/" className="text-primary hover:underline hover:text-primary/80 transition-colors">
                                    Micose de unha
                                </Link>
                            </li>
                            <li>
                                <Link href="/fissuras-ou-rachaduras-de-calcanhar/" className="text-primary hover:underline hover:text-primary/80 transition-colors">
                                    Fissuras ou rachaduras de calcanhar
                                </Link>
                            </li>
                            <li>
                                <Link href="/verruga-plantar-olho-de-peixe/" className="text-primary hover:underline hover:text-primary/80 transition-colors">
                                    Verruga plantar (Olho de Peixe)
                                </Link>
                            </li>
                            <li>
                                <Link href="/frieiras/" className="text-primary hover:underline hover:text-primary/80 transition-colors">
                                    Tratamento de frieiras
                                </Link>
                            </li>
                            <li>
                                <Link href="/infeccoes/" className="text-primary hover:underline hover:text-primary/80 transition-colors">
                                    Infecções podológicas
                                </Link>
                            </li>
                            <li>
                                <Link href="/tratamento-para-calosidade/" className="text-primary hover:underline hover:text-primary/80 transition-colors">
                                    Tratamento para calosidade
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </section>
        </main>
    );
}
