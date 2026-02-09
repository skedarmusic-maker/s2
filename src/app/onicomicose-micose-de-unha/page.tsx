
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
    title: "Onicomicose (Micose de Unha) em Santo Amaro | Simone Militz",
    description:
        "Tratamento especializado para onicomicose (micose de unha) na Zona Sul de SP. Elimine fungos e recupere a saúde das suas unhas com técnicas profissionais.",
    alternates: {
        canonical: "https://simonemilitzpodologa.com.br/onicomicose-micose-de-unha/",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function OnicomicosePage() {
    return (
        <main className="flex min-h-screen flex-col bg-slate-50">
            {/* Hero Section - Clean & Direct */}
            <section className="bg-primary py-24 text-white">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                        Onicomicose
                        <span className="block text-2xl md:text-3xl font-normal mt-2 opacity-90">(Micose de Unha)</span>
                    </h1>
                    <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto font-light">
                        Recupere a saúde e a estética das suas unhas com tratamento especializado.
                    </p>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">

                        {/* Left Column: Text Content */}
                        <div className="order-2 lg:order-1 space-y-8">
                            <div className="prose prose-lg max-w-none text-slate-600">
                                <p className="lead text-xl font-medium text-slate-900 mb-8 leading-relaxed">
                                    Livre-se da micose de unha com tratamento especializado na <strong className="text-primary">Simone Militz Podologia</strong>, na Zona Sul de São Paulo! Se você busca solução para a onicomicose no Jardim Campo Grande, Interlagos ou região da Sabará, nossa podóloga utiliza técnicas e produtos eficazes para eliminar o fungo e restaurar a saúde e a estética das suas unhas.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-primary">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Avaliação e Preparo da Unha</h3>
                                            <p className="text-slate-600">Inspeção da unha para determinar o grau da micose e desbastamento do tecido ungueal afetado para facilitar a penetração do medicamento.</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-primary">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Aplicação Terapêutica</h3>
                                            <p className="text-slate-600">Uso de substâncias antifúngicas profissionais diretamente na área tratada.</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-primary">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Acompanhamento e Orientação de Higiene</h3>
                                            <p className="text-slate-600">Definição de protocolo contínuo com orientações domiciliares.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-10">
                                    <a
                                        href="https://wa.me/5511992299294"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 hover:scale-105 transition-all"
                                    >
                                        Agendar Avaliação no WhatsApp
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Image */}
                        <div className="order-1 lg:order-2 relative h-[400px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 rotate-1 hover:rotate-0 transition-transform duration-500">
                            <Image
                                src="/image/Simone_Militz_Podologia_Sao_Paulo_Unhas_encravadas_Frieiras_Tratamento_para-_Calos20-Counter-1.webp"
                                alt="Tratamento de onicomicose e micose de unha"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                priority
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* Semantic Links Section (Outros Tratamentos) */}
            <section className="bg-slate-50 py-16 border-t border-slate-200">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
                    <h2 className="text-2xl font-bold text-slate-800 mb-8">
                        Outros tratamentos podológicos
                    </h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link href="/unhas-encravadas/" className="px-5 py-2.5 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-md transition-all border border-slate-200 hover:border-primary">
                            Unhas Encravadas
                        </Link>
                        <Link href="/fissuras-ou-rachaduras-de-calcanhar/" className="px-5 py-2.5 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-md transition-all border border-slate-200 hover:border-primary">
                            Fissuras de Calcanhar
                        </Link>
                        <Link href="/verruga-plantar-olho-de-peixe/" className="px-5 py-2.5 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-md transition-all border border-slate-200 hover:border-primary">
                            Verruga Plantar (Olho de Peixe)
                        </Link>
                        <Link href="/tratamento-para-calosidade/" className="px-5 py-2.5 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-md transition-all border border-slate-200 hover:border-primary">
                            Calosidade
                        </Link>
                        <Link href="/frieiras/" className="px-5 py-2.5 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-md transition-all border border-slate-200 hover:border-primary">
                            Frieiras
                        </Link>
                        <Link href="/infeccoes/" className="px-5 py-2.5 bg-white rounded-full text-slate-600 font-medium hover:text-primary hover:shadow-md transition-all border border-slate-200 hover:border-primary">
                            Infecções
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
