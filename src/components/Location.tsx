import { MapPin, Clock, Phone } from "lucide-react";

export default function Location() {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-12 lg:grid-cols-2">

                    {/* Info Column */}
                    <div className="space-y-8">
                        <h2 className="text-3xl font-heading font-bold sm:text-4xl text-slate-900">
                            Localização e Contato
                        </h2>
                        <p className="text-lg text-slate-600">
                            Estamos localizados na Zona Sul de São Paulo, no Jardim Campo Grande, com fácil acesso e estacionamento.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="mt-1 flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">Endereço</h3>
                                    <p className="text-slate-600">
                                        Av. Nossa Sra. do Sabará, 2122<br />
                                        Jardim Campo Grande, São Paulo - SP<br />
                                        CEP: 04686-002
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="mt-1 flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">Horário de Atendimento</h3>
                                    <p className="text-slate-600">
                                        Segunda a Sexta: 08h às 19h<br />
                                        Sábado: 08h às 14h
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="mt-1 flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">Contato</h3>
                                    <p className="text-slate-600">
                                        <a href="tel:+5511992299294" className="hover:text-primary transition-colors">
                                            (11) 99229-9294
                                        </a>
                                    </p>
                                    <p className="text-sm text-slate-500 mt-1">
                                        simonecmilitz@gmail.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Column */}
                    <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.430037149363!2d-46.68665022480398!3d-23.673383038332386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5030c64998d9%3A0x6e9b9c9c9c9c9c9c!2sAv.%20Nossa%20Sra.%20do%20Sabar%C3%A1%2C%202122%20-%20Jardim%20Campo%20Grande%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004686-002!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Mapa de Localização - Simone Militz Podologia"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
