import { HeartHandshake, SmilePlus, Sparkles, ThumbsUp } from "lucide-react"

const benefits = [
    {
        icon: <SmilePlus className="h-10 w-10 text-primary" />,
        title: "Crianças mais interessadas",
        description: "Veja os olhinhos brilhando de curiosidade e alegria ao aprender sobre a Bíblia.",
    },
    {
        icon: <Sparkles className="h-10 w-10 text-primary" />,
        title: "Aprendizado leve e prazeroso",
        description: "Momentos de ensino que mais parecem uma brincadeira divertida em família ou na igreja.",
    },
    {
        icon: <ThumbsUp className="h-10 w-10 text-primary" />,
        title: "Menos esforço para você",
        description: "Chega de passar horas planejando. Tenha materiais prontos e eficazes na palma da sua mão.",
    },
    {
        icon: <HeartHandshake className="h-10 w-10 text-primary" />,
        title: "Confiança para ensinar",
        description: "Sinta a tranquilidade de saber que está transmitindo a Palavra de Deus de uma forma que conecta.",
    },
]

export default function BenefitsSection() {
    return (
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-3xl text-center">
                  <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                    Imagine momentos de ensino assim...
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground">
                    Mais do que jogos, nosso kit proporciona experiências que marcam a vida espiritual das crianças.
                  </p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {benefits.map((benefit) => (
                        <div key={benefit.title} className="text-center">
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                                {benefit.icon}
                            </div>
                            <h3 className="mt-6 font-headline text-xl font-bold">{benefit.title}</h3>
                            <p className="mt-2 text-muted-foreground">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
