import { Award, HeartHandshake, Sparkles } from "lucide-react";

const differentials = [
    {
        title: "Experiência Comprovada",
        description: "Anos de prática clínica e atualização constante em podologia avançada.",
        icon: Award,
    },
    {
        title: "Cuidado Humanizado",
        description: "Atendimento acolhedor, onde cada paciente é tratado com respeito e atenção individualizada.",
        icon: HeartHandshake,
    },
    {
        title: "Tecnologia e Segurança",
        description: "Equipamentos esterilizados e tecnologia de ponta para garantir procedimentos seguros e indolores.",
        icon: Sparkles,
    },
];

export default function Differentials() {
    return (
        <section className="py-20 bg-white">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-heading font-bold sm:text-4xl text-slate-900">
                            Por que escolher a Simone Militz?
                        </h2>
                        <p className="text-lg text-slate-600">
                            Nosso compromisso vai além do tratamento. Buscamos proporcionar bem-estar e qualidade de vida através da saúde dos seus pés.
                        </p>

                        <ul className="space-y-8 mt-8">
                            {differentials.map((item, index) => (
                                <li key={index} className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <item.icon className="h-6 w-6" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                                        <p className="text-slate-600 mt-1">{item.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative rounded-2xl bg-green-50 p-8 lg:p-12 border border-green-100">
                        <blockquote className="text-xl font-medium text-slate-700 italic border-l-4 border-primary pl-6">
                            "Acredito que pés saudáveis são a base para uma vida ativa e feliz. Meu objetivo é oferecer um tratamento que une técnica precisa e carinho em cada detalhe."
                        </blockquote>
                        <div className="mt-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden">
                                {/* Placeholder for Simone's photo if available later */}
                                <div className="w-full h-full bg-primary/20 flex items-center justify-center text-primary font-bold">SM</div>
                            </div>
                            <div>
                                <div className="font-bold text-slate-900">Simone Militz</div>
                                <div className="text-sm text-slate-500">Podóloga Especialista</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
