import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

                    {/* Brand & Social */}
                    <div className="space-y-4">
                        <div className="relative h-24 w-72 -ml-3">
                            <Image
                                src="/image/simonemilitzpodologa.com.brwp-contentuploads202510-logo.png.png"
                                alt="Simone Militz Podologia"
                                fill
                                className="object-contain object-left brightness-0 invert"
                                priority
                            />
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Excelência em podologia e cuidado integral dos pés. Tratamentos especializados com tecnologia e atendimento humanizado.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a
                                href="https://www.instagram.com/simonemilitzpodologia"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-primary transition-colors p-2 hover:bg-slate-800 rounded-full"
                                aria-label="Siga-nos no Instagram"
                            >
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a
                                href="https://www.facebook.com/simonemilitzpodologia"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-primary transition-colors p-2 hover:bg-slate-800 rounded-full"
                                aria-label="Curta nossa página no Facebook"
                            >
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a
                                href="https://wa.me/5511992299294"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-primary transition-colors p-2 hover:bg-slate-800 rounded-full"
                                aria-label="Fale conosco no WhatsApp"
                            >
                                <MessageCircle className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-white">Menu Rápido</h4>
                        <nav>
                            <ul className="space-y-3 text-sm">
                                <li><Link href="/" className="hover:text-primary transition-colors block py-1">Início</Link></li>
                                <li><Link href="/sobre-nos/" className="hover:text-primary transition-colors block py-1">Sobre nós</Link></li>
                                <li><Link href="/servicos/" className="hover:text-primary transition-colors block py-1">Serviços</Link></li>
                                <li><Link href="/contato/" className="hover:text-primary transition-colors block py-1">Contato</Link></li>
                            </ul>
                        </nav>
                    </div>

                    {/* Services - SEO Optimized */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-white">Tratamentos</h4>
                        <nav>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><Link href="/unhas-encravadas/" className="hover:text-primary transition-colors block py-0.5">Unha Encravada</Link></li>
                                <li><Link href="/onicomicose-micose-de-unha/" className="hover:text-primary transition-colors block py-0.5">Micose de Unha</Link></li>
                                <li><Link href="/fissuras-ou-rachaduras-de-calcanhar/" className="hover:text-primary transition-colors block py-0.5">Fissuras de Calcanhar</Link></li>
                                <li><Link href="/verruga-plantar-olho-de-peixe/" className="hover:text-primary transition-colors block py-0.5">Verruga Plantar</Link></li>
                                <li><Link href="/frieiras/" className="hover:text-primary transition-colors block py-0.5">Frieiras</Link></li>
                                <li><Link href="/infeccoes/" className="hover:text-primary transition-colors block py-0.5">Infecções</Link></li>
                                <li><Link href="/tratamento-para-calosidade/" className="hover:text-primary transition-colors block py-0.5">Calosidade</Link></li>
                                <li className="pt-2">
                                    <Link href="/servicos/" className="text-primary hover:text-white transition-colors font-medium text-xs uppercase tracking-wider block py-1">
                                        Ver todos os serviços &rarr;
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-white">Atendimento</h4>
                        <address className="not-italic space-y-3 text-sm text-slate-400">
                            <div className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                <span>
                                    Av. Nossa Sra. do Sabará, 2122<br />
                                    Jardim Campo Grande, São Paulo - SP<br />
                                    CEP: 04686-002
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-primary shrink-0" />
                                <a href="tel:+5511992299294" className="hover:text-white transition-colors">
                                    (11) 99229-9294
                                </a>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-primary shrink-0" />
                                <a href="mailto:simonecmilitz@gmail.com" className="hover:text-white transition-colors">
                                    simonecmilitz@gmail.com
                                </a>
                            </div>

                            <div className="pt-4">
                                <a
                                    href="https://wa.me/5511992299294"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-2.5 rounded-lg transition-colors font-medium w-full sm:w-auto"
                                >
                                    <MessageCircle className="h-4 w-4" />
                                    Agendar Agora
                                </a>
                            </div>
                        </address>
                    </div>

                </div>

                <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>&copy; {currentYear} Simone Militz Podologia. Todos os direitos reservados.</p>
                    <div className="flex gap-4">
                        <Link href="/politica-de-privacidade" className="hover:text-slate-300 transition-colors">Privacidade</Link>
                        <Link href="/termos-de-uso" className="hover:text-slate-300 transition-colors">Termos</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
