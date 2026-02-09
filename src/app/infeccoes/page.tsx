
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
    title: "Tratamento de Infecções nos Pés em Santo Amaro | Simone Militz",
    description:
        "Especialista em tratamento de infecções nos pés em Santo Amaro. Procedimentos seguros para unhas encravadas, micoses e outras patologias infecciosas. Agende sua avaliação.",
    alternates: {
        canonical: "https://simonemilitzpodologa.com.br/infeccoes/",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function InfeccoesPage() {
    return (
        <main className="flex min-h-screen flex-col bg-slate-50">
            {/* Hero Section - Clean & Direct */}
            <section className="bg-primary py-20 text-white">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                        Infecções
                    </h1>
                    <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                        Restaurando a saúde dos seus pés com segurança e procedimetos estéreis.
                    </p>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">

                        {/* Left Column: Text Content */}
                        <div className="order-2 lg:order-1 space-y-8">
                            <div className="prose prose-lg max-w-none text-slate-600">
                                <p className="lead text-xl font-medium text-slate-900 mb-6">
                                    Se você busca um tratamento de infecções em Santo Amaro, conte com a expertise da <strong className="text-primary">Simone Militz Podologia</strong>. Oferecemos um serviço especializado, com higiene rigorosa e técnicas modernas para restaurar a saúde e a estética dos seus pés, garantindo resultados duradouros.
                                </p>

                                <ul className="space-y-4 list-none pl-0">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="block text-slate-900 text-lg">Avaliação e Diagnóstico</strong>
                                            <span>Inspeção detalhada da área afetada e identificação do tipo de infecção (fúngica, bacteriana, etc.).</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="block text-slate-900 text-lg">Antissepsia e Limpeza Profunda</strong>
                                            <span>Higienização rigorosa da área, remoção do tecido contaminado e aplicação de produtos antissépticos específicos.</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="block text-slate-900 text-lg">Orientação e Acompanhamento</strong>
                                            <span>Indicação de cuidados domiciliares, uso de medicamentos tópicos (se necessário) e agendamento de retorno para acompanhamento da evolução.</span>
                                        </div>
                                    </li>
                                </ul>

                                <div className="pt-8">
                                    <a
                                        href="https://wa.me/5511992299294"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-bold text-white shadow hover:bg-primary/90 transition-all"
                                    >
                                        Agendar uma consulta agora!
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Image (Simple & Professional) */}
                        <div className="order-1 lg:order-2 relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white">
                            <Image
                                src="/image/Simone_Militz_Podologia_Sao_Paulo_Unhas_encravadas_Frieiras_Tratamento_para-_Calos_Counter_2.webp"
                                alt="Tratamento de infecção podológica"
                                fill
                                className="object-cover object-[center_60%]"
                                priority
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* Semantic Links Section (Outros Tratamentos) */}
            <section className="bg-slate-100 py-12 border-t border-slate-200">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl text-center">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Outros tratamentos podológicos
                    </h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link href="/unhas-encravadas/" className="px-4 py-2 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-sm transition-all border border-slate-200 hover:border-primary/30">
                            Unhas Encravadas
                        </Link>
                        <Link href="/onicomicose-micose-de-unha/" className="px-4 py-2 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-sm transition-all border border-slate-200 hover:border-primary/30">
                            Micose de Unha
                        </Link>
                        <Link href="/fissuras-ou-rachaduras-de-calcanhar/" className="px-4 py-2 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-sm transition-all border border-slate-200 hover:border-primary/30">
                            Fissuras de Calcanhar
                        </Link>
                        <Link href="/verruga-plantar-olho-de-peixe/" className="px-4 py-2 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-sm transition-all border border-slate-200 hover:border-primary/30">
                            Verruga Plantar (Olho de Peixe)
                        </Link>
                        <Link href="/tratamento-para-calosidade/" className="px-4 py-2 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-sm transition-all border border-slate-200 hover:border-primary/30">
                            Calosidade
                        </Link>
                        <Link href="/frieiras/" className="px-4 py-2 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-sm transition-all border border-slate-200 hover:border-primary/30">
                            Frieiras
                        </Link>
                    </div>
                    <p className="mt-6 text-slate-500 text-sm">
                        Na Simone Militz Podologia, oferecemos soluções completas para a saúde dos seus pés.
                    </p>
                </div>
            </section>
        </main>
    );
}
