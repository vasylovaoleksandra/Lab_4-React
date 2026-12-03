import {Link} from 'react-router-dom';
export default function Home(){
    return(
        <section className="hero">
            <span>ТВІЙ СПОРТ. ТВОЇ ПРАВИЛА.</span>
            <h1>FORMA SPORT</h1>
            <p>Спортивний одяг, взуття та інвентар для твоїх тренувань.</p>
            <Link className="button" to="/products">Перейти до каталогу</Link>
        </section>
    );
}