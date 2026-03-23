import Header from "../../components/Header/Header";
import Banner from "../../components/Banner/Banner.jsx";
import Cards from "../../components/Cards/Cards.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import Titulo from "../../components/Titulo/Titulo.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import { useState, useEffect } from "react";

export default function Home() {
    const [total, setTotal] = useState(0);
    const [livros, setLivros] = useState([]);
    const [busca, setBusca] = useState("");

    // Função para buscar os livros (original)
    async function buscarLivros() {
        let resposta = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livro?=machado");
        resposta = await resposta.json();

        setLivros(resposta.livros || []);
        setTotal(resposta.total || 0);
    }

    // 🔥 busca dinâmica
    async function buscarLivrosPorNome(termo) {
        try {
            let resposta = await fetch(`https://apps-api-livros.ucxocw.easypanel.host/livro?titulo=${termo}`);
            resposta = await resposta.json();

            setLivros(resposta.livros || []);
            setTotal(resposta.total || 0);
        } catch (erro) {
            console.error("Erro:", erro);
            setLivros([]);
        }
    }

    useEffect(() => {
        buscarLivros();
    }, []);

    return (
        <>
            <Header titulo="BOOKPLUS" />
            <Banner />
            <Titulo
                subtitulo="NOVIDADES"
                titulo="Destaques da Semana"
            />


            <div className="container mt-4">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar livro..."
                            value={busca}
                            onChange={(e) => {
                                const valor = e.target.value;
                                setBusca(valor);

                                if (valor.trim() === "") {
                                    buscarLivros(); // volta lista normal
                                } else {
                                    buscarLivrosPorNome(valor); // busca automática
                                }
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="container mt-5">
                <div className="row g-4">
                    {livros.map((livro, index) => (
                        <div key={index} className="col-6 col-md-4 col-lg-3">
                            <Cards
                                titulo={livro.titulo}
                                descricao={livro.descricao}
                                imagem={livro.imagem || "/img1.png"}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </>
    );
}