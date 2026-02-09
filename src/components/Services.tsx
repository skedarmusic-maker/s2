import { ArrowRight, Drill, Footprints, ShieldCheck, Thermometer, Stethoscope, Microscope } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const services = [
    {
        title: "Unha Encravada (Onicocriptose)",
        description: "Tratamento especializado para alívio imediato da dor e correção do crescimento da unha com técnicas minimamente invasivas.",
        icon: Drill,
        href: "/unhas-encravadas/"
    },
    {
        title: "Micose de Unha (Onicomicose)",
        description: "Tratamento eficaz para eliminação de fungos, recuperando a saúde e estética das suas unhas.",
        icon: ShieldCheck,
        href: "/onicomicose-micose-de-unha/"
    },
    {
        title: "Fissuras ou Rachaduras de Calcanhar",
        description: "Tratamento para fissuras profundas e rachaduras, devolvendo a hidratação e integridade da pele.",
        icon: Footprints,
        href: "/fissuras-ou-rachaduras-de-calcanhar/"
    },
    {
        title: "Verruga Plantar (Olho de Peixe)",
        description: "Remoção segura de verrugas plantares com técnicas especializadas para evitar recidivas.",
        icon: Microscope,
        href: "/verruga-plantar-olho-de-peixe/"
    },
    {
        title: "Tratamento Frieiras Santo Amaro",
        description: "Cuidados específicos para frieiras, prevenindo infecções secundárias e desconforto.",
        icon: Thermometer,
        href: "/frieiras/"
    },
    {
        title: "Infecções",
        description: "Controle e tratamento de infecções podológicas com protocolos de segurança e higiene rigorosos.",
        icon: Stethoscope,
        href: "/infeccoes/"
    },
    {
        title: "Tratamento para Calosidade",
        description: "Remoção técnica de calos e calosidades para devolver o conforto ao caminhar e a maciez da pele.",
        icon: Footprints,
        href: "/tratamento-para-calosidade/"
    },
];

interface ServicesProps {
    title?: string;
    description?: string;
    headingLevel?: 'h1' | 'h2';
}

export default function Services({
    title = "Nossos Serviços",
    description = "Soluções completas e tratamentos personalizados para manter a saúde e beleza dos seus pés.",
    headingLevel = 'h2'
}: ServicesProps) {
    const Heading = headingLevel;

    return (
        <section className="py-20 bg-slate-50">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <Heading className="text-3xl font-heading font-bold sm:text-4xl text-slate-900">
                        {title}
                    </Heading>
                    {description && (
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            {description}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <Link
                                key={index}
                                href={service.href}
                                className="group flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 ease-in-out transform hover:-translate-y-2 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                <div className="p-4 rounded-full bg-green-50 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm group-hover:shadow-md">
                                    <Icon className="h-8 w-8" />
                                </div>

                                <h3 className="text-xl font-heading font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors duration-300">
                                    {service.title}
                                </h3>

                                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                <div className="mt-auto text-primary font-medium text-sm flex items-center opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                    Saiba mais <ArrowRight className="ml-1 h-4 w-4" />
                                </div>
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="https://wa.me/5511992299294"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            "inline-flex items-center justify-center rounded-full text-base font-bold transition-all hover:scale-105 active:scale-95",
                            "bg-primary text-white shadow-lg hover:shadow-primary/30",
                            "h-14 px-10"
                        )}
                    >
                        Agendar Avaliação Gratuita
                    </a>
                </div>
            </div>
        </section>
    );
}
