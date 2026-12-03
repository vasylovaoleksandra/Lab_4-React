import {Link} from 'react-router-dom';
export default function Header({count}){
    return(
        <header>
            <Link className="logo" to="/">FORMA <span>SPORT</span></Link>
            <nav>
                <Link to="/">Головна</Link>
                <Link to="/products">Каталог</Link>
                <Link to="/cart">Кошик ({count})</Link>
            </nav>
        </header>
    );
}