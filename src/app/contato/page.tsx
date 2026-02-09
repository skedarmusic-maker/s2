import { Metadata } from "next";
import { MessageCircle, MapPin, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
    title: "Contato | Simone Militz Podologia",
    description: "Entre em contato e agende sua consulta. Podologia especializada em Santo Amaro.",
};

export default function ContatoPage() {
    return (
        <main className="container px-4 py-24 mx-auto text-center space-y-12 min-h-[60vh] flex flex-col justify-center items-center">
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900">
                Entre em Contato
            </h1>

            <div className="grid md:grid-cols-3 gap-8 w-full max-w-4xl">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center">
                    <Phone className="h-8 w-8 text-primary mb-4" />
                    <h3 className="font-bold text-slate-900 mb-2">Telefone</h3>
                    <p className="text-slate-600">(11) 99229-9294</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center">
                    <Mail className="h-8 w-8 text-primary mb-4" />
                    <h3 className="font-bold text-slate-900 mb-2">Email</h3>
                    <p className="text-slate-600">simonecmilitz@gmail.com</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center">
                    <MapPin className="h-8 w-8 text-primary mb-4" />
                    <h3 className="font-bold text-slate-900 mb-2">Endereço</h3>
                    <p className="text-slate-600">Av. Nossa Sra. do Sabará, 2122<br />Santo Amaro, SP</p>
                </div>
            </div>

            <a
                href="https://wa.me/5511992299294"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-primary text-white h-14 px-8 text-lg font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/20"
            >
                <MessageCircle className="mr-2 h-5 w-5" />
                Falar no WhatsApp
            </a>
        </main>
    );
}
