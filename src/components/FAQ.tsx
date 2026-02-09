// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion"; // Assuming shadcn or similar, but I haven't installed it. I will build a simple accessible accordion or use disclosure pattern manually for now to keep deps low, or just a simple list.
// Actually, I have framer-motion, I can build a simple animated one or just use standard details/summary for simplicity and SEO.
// Let's use details/summary for zero-dependency accessible accordion.

export default function FAQ() {
    return (
        <section className="py-20 bg-white">
            <div className="container px-4 md:px-6 mx-auto max-w-3xl">
                <h2 className="text-3xl font-heading font-bold sm:text-4xl text-slate-900 text-center mb-12">
                    Perguntas Frequentes
                </h2>

                <div className="space-y-4">
                    <details className="group border border-slate-200 rounded-lg bg-slate-50 open:bg-white transition-colors">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-6 font-medium text-slate-900 group-open:text-primary">
                            <span>Vocês aceitam convênio médico?</span>
                            <span className="transition group-open:rotate-180">
                                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                            </span>
                        </summary>
                        <div className="px-6 pb-6 text-slate-600">
                            <p>Atualmente trabalhamos com atendimento particular e fornecemos nota fiscal para solicitação de reembolso junto ao seu convênio, caso seu plano ofereça essa modalidade.</p>
                        </div>
                    </details>

                    <details className="group border border-slate-200 rounded-lg bg-slate-50 open:bg-white transition-colors">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-6 font-medium text-slate-900 group-open:text-primary">
                            <span>O tratamento para unha encravada dói?</span>
                            <span className="transition group-open:rotate-180">
                                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                            </span>
                        </summary>
                        <div className="px-6 pb-6 text-slate-600">
                            <p>Utilizamos técnicas avançadas e minimamente invasivas para garantir o máximo conforto. Em casos de inflamação aguda, aplicamos procedimentos para aliviar a dor imediatamente.</p>
                        </div>
                    </details>

                    <details className="group border border-slate-200 rounded-lg bg-slate-50 open:bg-white transition-colors">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-6 font-medium text-slate-900 group-open:text-primary">
                            <span>Como agendar uma avaliação?</span>
                            <span className="transition group-open:rotate-180">
                                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                            </span>
                        </summary>
                        <div className="px-6 pb-6 text-slate-600">
                            <p>O agendamento é muito simples! Basta clicar no botão de WhatsApp aqui no site ou ligar para (11) 99229-9294. Nossa equipe encontrará o melhor horário para você.</p>
                        </div>
                    </details>
                </div>
            </div>
        </section>
    );
}
