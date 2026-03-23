import css from "./Cards.module.css";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Cards({ titulo, imagem }) {
    return (
        <div className="card border-0">
            <img
                src={imagem}
                className="card-img-top rounded"
                alt={titulo}
                style={{
                    height: "250px",
                    objectFit: "cover"
                }}
            />

            <div className="mt-2">
                <small className="text-uppercase text-muted">POESIA</small>
                <h5 className="fw-bold mt-1">{titulo}</h5>
            </div>
        </div>
    );
}
