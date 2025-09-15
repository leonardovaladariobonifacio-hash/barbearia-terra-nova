import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Check, Mail, Phone, Star, Scissors, Shield, Sparkles, CalendarClock, MapPin, Clock } from "lucide-react";

/**
 * Barbearia Terra Nova — Landing Page (estilo Black Zone)
 * Paleta: preto + dourado (amber)
 * Seções: Navbar, Hero, Bandejas (diferenciais), Serviços, Assinatura, Galeria, Horários, Mapa/Contato, Rodapé
 */

export default function LandingTemplate() {
  const nav = [
    { name: "Início", href: "#inicio" },
    { name: "Serviços", href: "#servicos" },
    { name: "Assinatura", href: "#planos" },
    { name: "Horários", href: "#horarios" },
    { name: "Contato", href: "#contato" },
  ];

  const features = [
    { icon: <Scissors className="h-5 w-5" />, title: "Cortes modernos", desc: "Do clássico ao degradê, estilo para todas as ocasiões." },
    { icon: <Shield className="h-5 w-5" />, title: "Ambiente premium", desc: "Conforto, higiene e atendimento atencioso desde 2019." },
    { icon: <CalendarClock className="h-5 w-5" />, title: "Agende fácil", desc: "Atendimento por ordem de chegada e com horário marcado." },
  ];

  const plans = [
    { name: "Corte Avulso", price: "R$50", tag: "Unitário", perks: ["Corte masculino", "Finalização inclusa", "~40min"], highlight: false },
    { name: "Mensal", price: "R$160", tag: "Mais escolhido", perks: ["Até 4 cortes/mês", "Agendamento prioritário", "Desconto em produtos"], highlight: true },
    { name: "Premium", price: "R$250", tag: "Experiência", perks: ["Cortes ilimitados*", "Barba inclusa", "Benefícios exclusivos"], highlight: false },
  ];

  return (
    <div id="inicio" className="min-h-screen bg-black text-zinc-100">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/70 border-b border-amber-500/20">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="h-7 w-7 rounded-xl bg-amber-400/20 grid place-items-center border border-amber-400/30">
              <Sparkles className="h-4 w-4 text-amber-300" />
            </div>
            <span className="text-white">Barbearia Terra Nova</span>
          </a>
          <ul className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
            {nav.map((item) => (
              <li key={item.name}>
                <a className="hover:text-white transition" href={item.href}>{item.name}</a>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <Button asChild className="rounded-2xl bg-amber-500 hover:bg-amber-400 text-black">
              <a href="#contato">Agendar</a>
            </Button>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/40 via-amber-600/30 to-yellow-900/30" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
            <Badge className="mb-4 bg-amber-500/15 text-amber-200 border-amber-400/30">SBC • Desde 2019</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Corte e barba com <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-200">padrão premium</span>
            </h1>
            <p className="mt-4 text-lg text-zinc-300 max-w-2xl mx-auto">Estilo e confiança em Terra Nova 2 — São Bernardo do Campo. Ordem de chegada e agendamento.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" className="rounded-2xl bg-amber-500 hover:bg-amber-400 text-black" asChild>
                <a href="https://wa.me/5511972072115" target="_blank" rel="noreferrer">Agendar no WhatsApp</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-2xl border-amber-400/30 text-amber-200" asChild>
                <a href="#servicos">Ver serviços</a>
              </Button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-6 text-sm text-zinc-400">
              <div className="flex items-center gap-1"><Star className="h-4 w-4 text-amber-300" /> 4.9 / 5</div>
              <div>+5 anos em SBC</div>
              <div>Qualidade e preço justo</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STRIP / DIFERENCIAIS */}
      <section aria-label="Diferenciais" className="border-y border-amber-500/20 bg-zinc-950/60">
        <div className="mx-auto max-w-6xl px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-amber-500/15 border border-amber-400/30 grid place-items-center text-amber-200">{f.icon}</div>
              <div>
                <p className="font-semibold text-white">{f.title}</p>
                <p className="text-sm text-zinc-300">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicos" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold">Nossos serviços</h2>
            <p className="mt-2 text-zinc-300">Corte masculino, barba, acabamento, pigmentação e prótese capilar (sob consulta).</p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {["Corte Tradicional","Degradê / Fade","Barba Completa","Corte + Barba","Pezinho & Acabamento","Kids"].map((s,i)=> (
              <Card key={i} className="bg-zinc-900 border-amber-500/20">
                <CardHeader>
                  <CardTitle className="text-white">{s}</CardTitle>
                </CardHeader>
                <CardContent className="text-zinc-300">
                  <p>Descrição breve do serviço. Tempo médio 30–45 min.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING / ASSINATURA */}
      <section id="planos" className="py-20 bg-zinc-950 border-y border-amber-500/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold">Planos de assinatura</h2>
            <p className="mt-2 text-zinc-300">Mantenha o visual sempre em dia com opções que cabem no bolso.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {plans.map((p) => (
              <Card key={p.name} className={`border-amber-500/20 ${p.highlight ? "bg-amber-500/10" : "bg-zinc-900"}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white">{p.name}</CardTitle>
                    <Badge className="bg-amber-500/20 text-amber-200 border border-amber-400/30">{p.tag}</Badge>
                  </div>
                  <div className="mt-4 text-3xl font-extrabold text-white">{p.price}<span className="text-base font-normal text-zinc-400">/mês</span></div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-zinc-300">
                    {p.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-300" /> {perk}</li>
                    ))}
                  </ul>
                  <Button className="mt-6 w-full rounded-2xl bg-amber-500 hover:bg-amber-400 text-black" asChild>
                    <a href="https://wa.me/5511972072115" target="_blank" rel="noreferrer">Assinar pelo WhatsApp</a>
                  </Button>
                  <p className="mt-3 text-xs text-zinc-400">*Ilimitado sujeito à disponibilidade e regras da unidade.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY (placeholders) */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold">Nosso ambiente</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl bg-zinc-900 border border-amber-500/20" />
            ))}
          </div>
        </div>
      </section>

      {/* HOURS */}
      <section id="horarios" className="py-16 bg-zinc-950 border-y border-amber-500/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <h3 className="text-2xl font-bold flex items-center gap-2"><Clock className="h-5 w-5 text-amber-300" /> Horários</h3>
              <ul className="mt-4 space-y-2 text-zinc-300">
                <li>Seg–Sex: 09h – 20h</li>
                <li>Sábado: 09h – 18h</li>
                <li>Domingo/Feriados: consultar</li>
              </ul>
              <p className="mt-4 text-sm text-zinc-400">Atendimento por ordem de chegada e com agendamento.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold flex items-center gap-2"><MapPin className="h-5 w-5 text-amber-300" /> Unidade</h3>
              <p className="mt-4 text-zinc-300">Terra Nova 2 — São Bernardo do Campo, SP</p>
              <div className="mt-4 aspect-video w-full rounded-xl border border-amber-500/20">
                <iframe title="Mapa Barbearia Terra Nova" className="h-full w-full rounded-xl" src="https://www.google.com/maps?q=Terra+Nova+2,+S%C3%A3o+Bernardo+do+Campo&output=embed" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contato" className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-zinc-900 border-amber-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white"><Mail className="h-5 w-5 text-amber-300" /> Envie uma mensagem</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={(e)=>e.preventDefault()} className="space-y-3">
                  <div>
                    <label className="text-sm text-zinc-300" htmlFor="nome">Nome</label>
                    <Input id="nome" placeholder="Seu nome" className="mt-1 bg-black/40 border-amber-500/20" />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-300" htmlFor="telefone">Telefone</label>
                    <Input id="telefone" type="tel" placeholder="(11) 97207-2115" className="mt-1 bg-black/40 border-amber-500/20" />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-300" htmlFor="servico">Serviço desejado</label>
                    <Textarea id="servico" placeholder="Ex: Corte + Barba" className="mt-1 bg-black/40 border-amber-500/20" />
                  </div>
                  <Button type="submit" className="rounded-2xl bg-amber-500 hover:bg-amber-400 text-black">Enviar</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900 border-amber-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white"><Phone className="h-5 w-5 text-amber-300" /> Contato direto</CardTitle>
              </CardHeader>
              <CardContent className="text-zinc-300 space-y-2">
                <p>WhatsApp: <a href="https://wa.me/5511972072115" className="underline text-amber-200 hover:text-amber-100">(11) 97207-2115</a></p>
                <p>E-mail: <a href="mailto:contato@barbeariaterranova.com" className="underline text-amber-200 hover:text-amber-100">contato@barbeariaterranova.com</a></p>
                <p>Endereço: Terra Nova 2 — São Bernardo do Campo, SP</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-amber-500/20 bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between text-sm text-zinc-400">
          <p>© {new Date().getFullYear()} Barbearia Terra Nova. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-amber-200">Instagram</a>
            <a href="#" className="hover:text-amber-200">Política de Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
