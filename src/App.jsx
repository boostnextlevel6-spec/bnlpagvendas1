import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx'
import { CheckCircle, Clock, Users, Star, ArrowRight, Play, Shield, Zap, MessageCircle, AlertTriangle, Target } from 'lucide-react'
import './App.css'

function App() {
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60) // 24 horas em segundos
  const [spotsLeft, setSpotsLeft] = useState(23) // Vagas restantes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Simulação de dinamicidade do contador de vagas
  useEffect(() => {
    const spotsTimer = setInterval(() => {
      setSpotsLeft(prev => {
        // Simula redução aleatória de vagas entre 1-3 a cada 5-10 minutos
        const shouldDecrease = Math.random() < 0.02 // 2% de chance a cada segundo
        if (shouldDecrease && prev > 5) {
          const decrease = Math.floor(Math.random() * 2) + 1 // Reduz 1-2 vagas
          return Math.max(5, prev - decrease) // Mínimo de 5 vagas
        }
        return prev
      })
    }, 1000)
    return () => clearInterval(spotsTimer)
  }, [])

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const testimonials = [
    {
      name: "Dr. Ana Silva",
      profession: "Dentista",
      result: "Aumentou agendamentos em 300% em 30 dias",
      avatar: "👩‍⚕️",
      story: "Antes da BNL, meus agendamentos eram inconsistentes. Com a otimização do WhatsApp, vi um salto de 300% em apenas um mês! Minha clínica nunca esteve tão movimentada."
    },
    {
      name: "Carlos Mendes",
      profession: "Advogado",
      result: "Captou 15 novos clientes no primeiro mês",
      avatar: "👨‍💼",
      story: "Eu sabia que precisava do digital, mas não sabia por onde começar. A BNL me deu o roteiro exato e, para minha surpresa, captei 15 novos clientes qualificados no primeiro mês. Incrível!"
    },
    {
      name: "Mariana Costa",
      profession: "Nutricionista",
      result: "Agenda lotada por 3 meses seguidos",
      avatar: "👩‍🔬",
      story: "Minha agenda vivia com lacunas. Depois de aplicar as estratégias da BNL, não só lotou, como já tenho fila de espera para os próximos 3 meses. É a previsibilidade que eu sempre quis."
    }
  ]

  const benefits = [
    {
      text: "Os 3 freios invisíveis que impedem 90% dos profissionais de captar online",
      icon: <Zap className="w-6 h-6 text-orange-500" />
    },
    {
      text: "Como transformar seu WhatsApp em uma máquina de agendamento", 
      icon: <MessageCircle className="w-6 h-6 text-green-500" />
    },
    {
      text: "O erro mais comum que está custando novos clientes",
      icon: <AlertTriangle className="w-6 h-6 text-red-500" />
    },
    {
      text: "Plano de ação imediato para 2025",
      icon: <Target className="w-6 h-6 text-blue-500" />
    }
  ]

  const faq = [
    {
      question: "Funciona para minha área?",
      answer: "Sim! Nossa metodologia funciona para qualquer profissão liberal: médicos, dentistas, advogados, psicólogos, nutricionistas, fisioterapeutas e muito mais."
    },
    {
      question: "Quanto tempo leva para ver resultados?",
      answer: "Os primeiros resultados aparecem em 7-14 dias. Em 30 dias, você terá uma transformação completa na sua captação online."
    },
    {
      question: "E se eu não souber usar tecnologia?",
      answer: "Nosso método é simples e prático. Você receberá templates prontos e suporte direto para implementar tudo passo a passo."
    },
    {
      question: "Posso cancelar se não gostar?",
      answer: "Sim! Oferecemos 30 dias de garantia incondicional. Se não ficar satisfeito, devolvemos 100% do seu investimento. É a nossa 'Garantia Impacto Rápido ou Seu Dinheiro de Volta'."
    },
    {
      question: "Qual o retorno esperado deste investimento?",
      answer: "Nossos clientes relatam um ROI médio de 3x a 5x em 90 dias. Com apenas 1 ou 2 novos clientes captados, você já recupera o investimento e começa a lucrar. É um investimento que se paga rapidamente."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <img src="/boost-next-level-logo.png" alt="Boost Next Level" className="h-8 w-auto" />
          </div>
          <Badge variant="destructive" className="animate-pulse">
            {spotsLeft} vagas restantes
          </Badge>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-6">
          Presença Digital de <span className="text-orange-500">Impacto Rápido</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 mb-8">
          Desvende os 3 Obstáculos que Impedem Sua Captação de Clientes e Acelere Seus Resultados
        </p>
        
        {/* Urgency Timer */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 inline-block">
          <div className="flex items-center gap-2 text-red-600 font-semibold">
            <Clock className="w-5 h-5" />
            Preço promocional expira em: {formatTime(timeLeft)}
          </div>
        </div>
      </section>

      {/* VSL Section */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Aperte o Play e Descubra em 7 Minutos o Que Está Travando Seus Resultados
          </h2>
          <p className="text-lg text-slate-600">
            7 minutos que podem transformar sua captação em 2025
          </p>
        </div>
        
        <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl">
          <div className="aspect-video relative">
            <img 
              src="/VSL_Thumbnail_Final_Conceito1.png" 
              alt="Os 3 Freios Invisíveis da Sua Captação Online" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 hover:bg-opacity-10 transition-all cursor-pointer group">
              <div className="bg-white bg-opacity-90 rounded-full p-4 group-hover:bg-opacity-100 transition-all">
                <Play className="w-12 h-12 text-slate-800 ml-1" fill="currentColor" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="text-white text-lg font-semibold bg-black bg-opacity-50 rounded px-4 py-2">
                Revelar os 3 Freios Invisíveis Agora
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
          O Que Você Vai Conquistar:
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border">
              {benefit.icon}
              <p className="text-slate-700">{benefit.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-slate-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
            Resultados Reais de Quem Já Aplicou:
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{testimonial.avatar}</div>
                  <h3 className="font-semibold text-slate-800">{testimonial.name}</h3>
                  <p className="text-slate-600 mb-3">{testimonial.profession}</p>
                  <div className="flex justify-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 font-medium">{testimonial.result}</p>
                  <p className="text-xs text-slate-500 mt-2 italic">{testimonial.story}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Offer */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-xl border p-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Sua Presença Digital de Impacto Rápido
            </h2>
            <p className="text-xl text-slate-600">
              O arsenal completo para transformar sua reputação em clientes em menos de 30 dias.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">O que você vai destravar ao garantir sua vaga:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <span><strong>Sua Própria Landing Page Profissional:</strong> Transforme Visitantes em Clientes Qualificados (Valor de mercado: R$ 800)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <span><strong>Roteiro de Conteúdo Estratégico para 3 Meses:</strong> O Fim da Ansiedade de "O Que Postar?" e Autoridade Consistente (Valor de mercado: R$ 450)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <span><strong>Sessão para Desenvolver sua Proposta de Valor Irresistível:</strong> Mensagem Clara e Poderosa que Torna Concorrentes Irrelevantes (Valor de mercado: R$ 250)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <span><strong>Otimização do seu WhatsApp e Instagram para Vendas:</strong> Transforme Seus Perfis em Máquinas de Captação de Clientes (Valor de mercado: R$ 300)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <span><strong>Kit de Design Profissional:</strong> 6 Templates 100% Editáveis no Canva para uma Marca Impecável (Valor de mercado: R$ 150)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <span><strong>Mini-Treinamento em PDF:</strong> Guia de Bolso com Melhores Práticas para Manter e Escalar Seus Resultados (Valor de mercado: R$ 50)</span>
                </li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="mb-4">
                <span className="text-2xl text-slate-500 line-through">De um valor real de mercado de R$ 2.000</span>
              </div>
              <div className="text-5xl font-bold text-green-600 mb-4">
                R$ 500
              </div>
              <div className="text-lg text-slate-600 mb-6">
                (Oferta especial de fundador)
              </div>
              
              {/* Seção de Garantia Destacada */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Shield className="w-8 h-8 text-green-600" />
                  <h3 className="text-xl font-bold text-green-800">
                    Garantia Impacto Rápido ou Seu Dinheiro de Volta
                  </h3>
                </div>
                <p className="text-center text-green-700">
                  30 dias de garantia incondicional. Se não ficar satisfeito, devolvemos 100% do seu investimento.
                </p>
              </div>

              <Button 
                size="lg" 
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 text-lg shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                QUERO MINHA PRESENÇA DIGITAL AGORA!
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
            Perguntas Frequentes
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faq.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg border">
                <AccordionTrigger className="px-6 py-4 text-left font-semibold text-slate-800 hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-slate-600">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-800 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Últimas Vagas Disponíveis</h2>
          <p className="text-xl mb-6">
            Apenas {spotsLeft} vagas restantes para garantir seu acesso
          </p>
          <div className="flex items-center justify-center gap-2 mb-6">
            <Users className="w-5 h-5" />
            <span>Mais de 500 profissionais já transformaram sua captação</span>
          </div>
          
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 px-8 text-lg shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            ACELERAR MINHA CAPTAÇÃO AGORA!
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-600">
          <div className="mb-4">
            <div className="text-2xl font-bold text-slate-800 mb-2">BNL</div>
            <p>Transformando profissionais em autoridades digitais</p>
          </div>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-slate-800">Política de Privacidade</a>
            <a href="#" className="hover:text-slate-800">Termos de Uso</a>
            <a href="#" className="hover:text-slate-800">Suporte</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

