import {useEffect, useState} from "react";
import css from "./Login.module.css";

export default function App() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [alerta, setAlerta] = useState('');

    async function realizarLogin() {
        let retorno = await fetch('https://apps-api-livros.ucxocw.easypanel.host/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // 'Authorization': 'Bearer ' + localStorage.getItem('token') // Usado em rotas PRIVADAS -> Que precisa de Login
            },
            body: JSON.stringify({
                email: email,
                senha: senha,
            })
        })

        retorno = await retorno.json();

        console.log(retorno);

        if (retorno.token) {
            setAlerta('Login realizado com sucesso');

            // SALVA NO BANCO DO JS
            localStorage.setItem('token', retorno.token);
            localStorage.setItem('usuario_nome', retorno.usuario.nome)
            localStorage.setItem('usuario_email',  retorno.usuario.email)
            localStorage.setItem('usuario_id', retorno.usuario.id)

        } else {
            setAlerta('E-mail ou senha estão incorretos.');
        }
    }

    // Executa o comando uma vez quando a página carrega
    useEffect(function () {

        let token = localStorage.getItem('token');

        if (token) {
            let nome = localStorage.getItem('usuario_nome');
            setAlerta('Olá, ' + nome + ' você já está logado.');
        }

    }, [])

    return (
        <div>
            <label>E-mail</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

            <label>Senha</label>
            <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />

            <button onClick={realizarLogin}>Enviar</button>

            <h3>{alerta}</h3>
        </div>
    )
}