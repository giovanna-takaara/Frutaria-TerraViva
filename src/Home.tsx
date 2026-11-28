import "./styles/utility.css"
import Logo from "./assets/icons/Logo.png"
import Menu from "./assets/icons/menu.svg"
import Close from "./assets/icons/close.svg"
import Instagram from "./assets/icons/instagram.png"
import Facebook from "./assets/icons/facebook.png"
import Youtube from "./assets/icons/youtube.png"
import "./styles/header.css"
import { useEffect, useState } from "react"
import Button from "./components/Button"
import Card from "./components/Card"
import TestimonialCard from "./components/TestimonialCard"
import HeroRectangleOne from "./assets/images/rectangleOne.png";
import HeroRectangleTwo from "./assets/images/rectangleTwo.png";
import Familia from "./assets/icons/iconefamiliar.svg";
import Verificado from "./assets/icons/iconeverificado.svg";
import Frutas from "./assets/icons/iconefrutas.svg";
import ProfileImageOne from "./assets/images/fotocliente1.png"
import Star from "./assets/images/estrela.png"
import StarOuter from "./assets/images/estrelaVazia.png"
import ProfileImageTwo from "./assets/images/FotoCliente2.png"
import ProfileImageThree from "./assets/images/FotoCliente3.png"
import Check from "./assets/images/Check.png"

import "./styles/hero.css";
import "./styles/solution.css";
import "./styles/testimonials.css";
import "./styles/pricing.css";
import "./styles/contact.css";
import "./styles/footer.css";
import type { FormEvent } from "react";



export default function Home() {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");


    useEffect(() => {
        const html = document.querySelector("html");
        if (html) {
            html.style.overflow = showMobileMenu ? "hidden" : "auto";
        }
    }, [showMobileMenu]);

    async function sendContactEmail(event: FormEvent) {
    event.preventDefault();

        try {
            const response = await fetch("/api/send-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email,
                    message
                }),
            });

            if (!response.ok) {
                const body = await response.json().catch(() => ({}));
                throw new Error(body.error ?? "Erro ao enviar mensagem");
            }

            alert("Mensagem enviada com sucesso!");
            setEmail("");
            setMessage("");
        } catch (error) {
            if (error instanceof Error) {
                alert(error.message);
            } else {
                alert("Não foi possível enviar sua mensagem.");
            }
        }
    }

    return (
        <>
            <header className="container py-sm">
                <nav className="flex items-center justify-between py-base">
                    <img src={Logo} alt="Logo" width={180} height={60} />

                    <div className="desktop-only">
                        <ul className="flex gap-1">
                            <li>
                                <a href="#">Home</a>
                            </li>

                            <li>
                                <a href="#solution">Soluções</a>
                            </li>

                            <li>
                                <a href="#testimonials">Depoimentos</a>
                            </li>

                            <li>
                                <a href="#pricing">Preços</a>
                            </li>

                            <li>
                                <a href="#contact">Contato</a>
                            </li>

                        </ul>
                    </div>

                    <div className="desktop-only">
                        <div className="flex items-center">
                            <a className="reverse-color ml-lg" href="">Login</a>
                            <Button text="Cadastre-se" />
                        </div>
                    </div>

                    <div className="mobile-menu">
                        {showMobileMenu ?
                            <div className="mobile-menu-content">
                                <div className="container flex">
                                    <ul>
                                        <li>
                                            <a href="#">Home</a>
                                        </li>

                                        <li>
                                            <a href="#solution">Soluções</a>
                                        </li>
                                        <li>
                                            <a href="#testimonials">Depoimentos</a>
                                        </li>
                                        <li>
                                            <a href="#pricing">Preços</a>
                                        </li>
                                        <li>
                                            <a href="#contact">Contato</a>
                                        </li>
                                        <li>
                                            <a className="reverse-color" href="#">Login</a>
                                        </li>

                                    </ul>

                                    <span onClick={() => setShowMobileMenu(!showMobileMenu)} className="btn-wrapper">
                                        <img src={Close} alt="ícone fechar menu" width={24} height={24} />
                                    </span>
                                </div>
                            </div>
                            :
                            <span onClick={() => setShowMobileMenu(!showMobileMenu)} className="btn-wrapper" >
                                <img src={Menu} alt="ícone menu" width={24} height={24} />
                            </span>
                        }
                    </div>

                </nav>
            </header>

            <section id="hero">

                <span className="desktop-only">
                    <img src={HeroRectangleTwo} alt="Retangulo um tela inicial" />
                </span>
                <img src={HeroRectangleOne} alt="Retangulo dois tela inicial" />

                <div className="container content">
                    <p className="desktop-only">
                        Bem-Vindo ao Hortifruti Terra Viva!
                    </p>
                    <h1>Qualidade que você vê, frescor que você sente!</h1>
                    <p>Frutas, verduras e legumes selecionados para levar mais sabor, cor e qualidade direto para a sua mesa.
                    </p>
                    <div className="flex gap-1">
                        <span><Button text="Cadastre-se" /></span>
                        <span className="desktop-only">
                            <Button text="Veja mais" secondary />
                        </span>
                    </div>
                </div>

            </section>

            <section className="container" id="solution">
                <header>
                    <span>
                        <h2>Nossos diferenciais</h2>
                        <span className="desktop-only">
                            <h2>Cuidando da sua família.</h2>
                        </span>
                    </span>
                    <p>
                        No <strong>Terra Viva</strong>, você encontra produtos selecionados, variedade e um
                        atendimento que faz você se sentir em casa.
                    </p>
                </header>

              <section className="even-columns">
                <Card
                    icon={Verificado}
                    title="Qualidade garantida"
                    description="Selecionamos nossos produtos com atenção e cuidado, buscando oferecer frutas, verduras e legumes de qualidade para deixar suas refeições ainda mais saborosas."
                />

                <Card
                    icon={Familia}
                    title="Ambiente Familiar"
                    description="Somos um hortifruti familiar que valoriza o atendimento próximo, a confiança e o carinho em cada visita. Aqui, você encontra aquele cuidado especial que faz a diferença."
                />

                <Card
                    icon={Frutas}
                    title="Produtos saudáveis"
                    description="Trabalhamos para oferecer frutas, verduras e legumes frescos, trazendo mais cor, sabor e variedade para o dia a dia da sua família. Mais saúde e sabor à sua mesa."
                />
            </section>
            </section>

            <section id="testimonials">
                <header>
                    <span>
                        <p className="desktop-only">
                            Conselho de quem conhece
                        </p>
                        <h2>Cada cliente importa!</h2>
                    </span>
                    <p>
                        Quem já conhece a Terra Viva sabe da qualidade dos nossos produtos! Trabalhamos todos os dias para levar frutas,
                        verduras e legumes selecionados até a mesa da sua família. Nosso compromisso é oferecer qualidade, variedade e
                        aquele cuidado especial que faz toda a diferença. Confira abaixo o que nossos clientes têm a dizer sobre nós!
                    </p>
                </header>

               <section className="carousel">
    <div className="carousel-content">

                        <TestimonialCard
                            image={ProfileImageOne}
                            text="Produtos de qualidade e preços justos. As frutas são muito boas, sempre encontro bastante variedade e o atendimento é maravilhoso. Recomendo muito!"
                            stars={5}
                            name="Mariana Nogueira"
                            occupation="ESTUDANTE DE ARQUITETURA"
                            starIcon={Star}
                            starOuterIcon={StarOuter}
                        />

                        <TestimonialCard
                            image={ProfileImageTwo}
                            text="Excelente hortifruti! Produtos de qualidade, ambiente agradável e atendimento muito bom. Com certeza voltarei mais vezes."
                            stars={5}
                            name="Marcelo Ávila"
                            occupation="FISIOTERAPEUTA"
                            starIcon={Star}
                            starOuterIcon={StarOuter}
                        />

                        <TestimonialCard
                            image={ProfileImageThree}
                            text="Já sou cliente há um bom tempo e gosto muito! Tudo muito bem selecionado, o pessoal é muito atencioso e dá para perceber o cuidado com os produtos."
                            stars={4}
                            name="Lúcia Carvalho"
                            occupation="PROFESSORA"
                            starIcon={Star}
                            starOuterIcon={StarOuter}
                        />

                        {/* Repetição dos cartões para o carrossel */}

                        <TestimonialCard
                            image={ProfileImageOne}
                            text="Produtos de qualidade e preços justos. As frutas são muito boas, sempre encontro bastante variedade e o atendimento é maravilhoso. Recomendo muito!"
                            stars={5}
                            name="Mariana Nogueira"
                            occupation="ESTUDANTE DE ARQUITETURA"
                            starIcon={Star}
                            starOuterIcon={StarOuter}
                        />

                        <TestimonialCard
                            image={ProfileImageTwo}
                            text="Excelente hortifruti! Produtos de qualidade, ambiente agradável e atendimento muito bom. Com certeza voltarei mais vezes."
                            stars={5}
                            name="Marcelo Ávila"
                            occupation="FISIOTERAPEUTA"
                            starIcon={Star}
                            starOuterIcon={StarOuter}
                        />

                        <TestimonialCard
                            image={ProfileImageThree}
                            text="Já sou cliente há um bom tempo e gosto muito! Tudo muito bem selecionado, o pessoal é muito atencioso e dá para perceber o cuidado com os produtos."
                            stars={4}
                            name="Lúcia Carvalho"
                            occupation="PROFESSORA"
                            starIcon={Star}
                            starOuterIcon={StarOuter}
                        />

                    </div>
                </section>
            </section>

            <section id="pricing" className="container">
                <header>
                    <p className="desktop-only">Nossos Produtos</p>
                    <h2>Qualidade e frescor em cada produto</h2>
                </header>

                <section className="even-columns gap-1.5">

                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Frutas</h3>
                            <p>Frutas selecionadas para levar mais sabor e qualidade para a sua mesa. </p>
                        </span>

                        <Button text="Conhecer" secondary />

                        <span className="hr" />

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Variedade e qualidade garantida</p>
                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Práticas para o dia a dia</p>
                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>ótimas para lanches</p>
                        </span>

                    </div>

                    <div className="pricing-card premium">
                        <span className="bonus">
                            <p>Destaque</p>
                        </span>

                        <span className="plan">
                            <h3>Legumes</h3>
                            <p>Legumes selecionados para garantir qualidade e frescor em cada refeição.</p>
                        </span>


                        <Button text="Conhecer" />

                        <span className="hr" />

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Combinações para todos os gostos</p>
                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Ótimo para acompanhar suas receitas</p>

                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Prepare do seu jeito</p>

                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Direto para sua mesa</p>
                        </span>
                    </div>

                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Mercearia</h3>
                            <p>Produtos essenciais para facilitar o abastecimento e atender suas necessidades.</p>
                        </span>

                        <Button text="Conhecer" secondary />

                        <span className="hr" />

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Itens para o dia a dia</p>
                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Praticidade para suas compras</p>
                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Produtos para toda a família</p>

                        </span>

                    </div>

                </section>
            </section>


            <section className="container" id="contact">
                <header>
                    <span>
                        <h2>Precisando de frutas, verduras ou itens do dia a dia?</h2>
                        <span className="desktop-only">
                            <h2>Mande uma Mensagem!</h2>
                        </span>
                    </span>
                    <p>
                        Estamos prontos para passar os valores do dia, montar seu pedido ou tirar qualquer dúvida sobre nossos produtos fresquinhos. É só chamar! 🍉🛒
                    </p>
                </header>

                <form onSubmit={sendContactEmail}>
                    <input type="email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <textarea name="message" id="message"
                        placeholder="Motivo do contato. Ex: Gostaria de fazer um orçamento de frutas e verduras para entrega."
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        required
                    />

                    <div className="contact-button">
                        <Button text="Enviar" />
                    </div>

                </form>

           </section>

            <footer id="footer">
              <div className="container footer-content">

                <div className="footer-social">
                  <img src={Logo} alt="Logo Terra Viva" width={220} />
                  <div className="footer-icons">
                    <a href="#" aria-label="Instagram">
                      <img src={Instagram} alt="Instagram" />
                    </a>
                    <a href="#" aria-label="Facebook">
                      <img src={Facebook} alt="Facebook" />
                    </a>
                    <a href="#" aria-label="YouTube">
                      <img src={Youtube} alt="YouTube" />
                    </a>
                  </div>
                </div>

                <div className="footer-column">
                  <h3>Empresa</h3>
                  <a href="#solution">Sobre nós</a>
                  <a href="#testimonials">Depoimentos</a>
                  <a href="#contact">Contato</a>
                </div>

                <div className="footer-column">
                  <h3>Soluções</h3>
                  <a href="#solution">Qualidade Garantida</a>
                  <a href="#solution">Ambiente Familiar</a>
                  <a href="#solution">Produtos Saudáveis</a>
                </div>

                <div className="footer-column">
                  <h3>Recursos</h3>
                  <a href="#pricing">Planos e preços</a>
                  <a href="#contact">Central de ajuda</a>
                  <a href="#contact">Fale conosco</a>
                </div>

              </div>

              <div className="footer-bottom">
                <p>© 2026 Frutaria Terra Viva. Todos os direitos reservados.</p>
              </div>

            </footer>
          </>
    );
}


