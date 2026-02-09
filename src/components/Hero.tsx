import { MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section
            id="hero"
            aria-label="Introdução - Simone Militz Podologia"
            className="relative flex min-h-[90vh] flex-col justify-center overflow-hidden py-12 lg:py-0 bg-slate-50/50"
        >
            {/* Background Elements - Organic Shapes */}
            <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-green-200/20 blur-3xl filter" />
            <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl filter" />

            <div className="container px-4 md:px-6 mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-8 md:py-12">

                    {/* Left Column: Content */}
                    <div className="space-y-0 animate-in fade-in slide-in-from-left-4 duration-700 order-2 lg:order-1">
                        {/* Logo placed here as requested - Massively Increased size (+50%) */}
                        <div className="relative h-40 w-full max-w-[350px] md:h-56 md:max-w-[600px] -ml-6 md:-ml-10">
                            <Image
                                src="/image/simonemilitzpodologa.com.brwp-contentuploads202510-logo.png.png"
                                alt="Simone Militz Podologia Logo"
                                fill
                                className="object-contain object-left"
                                priority
                            />
                        </div>

                        <div className="space-y-4">
                            {/* Compacted H1 */}
                            <h1 className="font-heading text-3xl font-medium tracking-tight text-primary sm:text-4xl md:text-5xl text-balance leading-tight">
                                Simone Militz Podologia: Excelência em Saúde e <br className="hidden xl:block" />
                                <span className="text-primary font-bold">Cuidado Integral dos Pés</span>
                            </h1>

                            <p className="max-w-[500px] text-base md:text-lg text-slate-600 leading-relaxed">
                                Cuidamos da saúde e estética dos seus pés com tratamentos especializados.
                                Atendemos calos, unhas encravadas, fissuras e muito mais.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <a
                                    href="https://wa.me/5511992299294"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn(
                                        "inline-flex items-center justify-center rounded-md text-base font-bold transition-all hover:brightness-110",
                                        "bg-primary text-white shadow-md hover:shadow-lg",
                                        "h-12 px-8 min-w-[200px]"
                                    )}
                                    aria-label="Agendar atendimento pelo WhatsApp"
                                >
                                    Marque uma consulta
                                </a>
                                <Link
                                    href="/servicos/"
                                    className={cn(
                                        "inline-flex items-center justify-center rounded-md text-base font-bold transition-all hover:bg-slate-100",
                                        "bg-white text-slate-700 border border-slate-200 shadow-sm",
                                        "h-12 px-8 min-w-[200px]"
                                    )}
                                >
                                    Conheça nossos tratamentos
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Image - Reduced constraints */}
                    <div className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-xl animate-in fade-in slide-in-from-right-4 duration-700 delay-200 order-1 lg:order-2">
                        <Image
                            src="/image/Simone_Militz_Podologia_Sao_Paulo_Unhas_encravadas_Frieiras_Tratamento_para _Calos-1_2.jpg"
                            alt="Tratamento de podologia humanizado"
                            fill
                            className="object-cover object-center"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority
                        />
                        {/* Floating Phone Button */}
                        <div className="absolute bottom-6 right-6">
                            <a
                                href="https://wa.me/5511992299294"
                                className="flex items-center justify-center h-14 w-14 bg-primary text-white rounded-md shadow-lg hover:scale-110 transition-transform"
                            >
                                <Phone className="h-6 w-6" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
