import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'Esses jogos são indicados para qual idade?',
    answer: 'Os jogos foram pensados para crianças de 4 a 12 anos e podem ser facilmente adaptados conforme a idade e o nível de compreensão de cada uma. Você pode simplificar as perguntas para os mais novos ou aprofundar para os mais velhos.',
  },
  {
    question: 'Preciso preparar aula ou material antes?',
    answer: 'Não! Essa é uma das maiores vantagens. Os jogos já vêm prontos para imprimir e usar, facilitando a aplicação imediata. É perfeito para quem tem pouco tempo.',
  },
  {
    question: 'As crianças realmente vão gostar e aprender?',
    answer: 'Sim! O formato de jogo é a linguagem universal das crianças. Ele ajuda a fixar o conteúdo de forma natural, divertida e sem pressão. Elas aprendem sem perceber que estão estudando.',
  },
  {
    question: 'Qual a diferença entre a oferta básica e a completa (R$19,90)?',
    answer: 'A oferta de R$19,90 é a mais vantajosa. Ela inclui todos os jogos da básica, mais uma variedade maior de atividades, desafios e todos os bônus, como o Gerador de Ideias com Inteligência Artificial.',
  },
  {
    question: 'Posso usar o material em casa e na igreja?',
    answer: 'Com certeza! O material é flexível e pode ser usado em casa com seus filhos, na Escola Bíblica Dominical, em células infantis ou qualquer encontro com crianças.',
  },
  {
    question: 'Vou receber o material na hora?',
    answer: 'Sim. O acesso ao material digital é imediato após a confirmação do pagamento. Você receberá tudo por e-mail.',
  },
  {
    question: 'É um pagamento único ou mensalidade?',
    answer: 'É um pagamento 100% único. Você paga apenas uma vez e tem acesso vitalício ao material para usar sempre que quiser.',
  },
    {
    question: 'Posso acessar pelo celular?',
    answer: 'Sim! O material é em formato digital (PDF), e você pode acessar e visualizar facilmente pelo celular, tablet ou computador.',
  },
];

export default function FaqSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ainda tem alguma dúvida? Nós te ajudamos a esclarecer.
          </p>
        </div>
        <Accordion type="single" collapsible className="mt-12 w-full">
          {faqItems.map((item, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-left font-bold">{item.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
