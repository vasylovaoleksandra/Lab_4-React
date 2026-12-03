import {useState,useEffect} from 'react';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import {getProducts} from './services/api';
import './App.css';
export default function App(){
    const [products,setProducts]=useState([]);
    const [cart,setCart]=useState(()=>JSON.parse(localStorage.getItem('formaCart')||'[]'));
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState('');
    useEffect(()=>{
        const saved=localStorage.getItem('formaProducts');
        if(saved){
            setProducts(JSON.parse(saved));
            setLoading(false);
        }else{
            getProducts()
                .then(data=>setProducts(data))
                .catch(()=>setError('Помилка завантаження товарів'))
                .finally(()=>setLoading(false));
        }
    },[]);
    useEffect(()=>{
        localStorage.setItem('formaCart',JSON.stringify(cart));
    },[cart]);
    function saveProducts(data){
        setProducts(data);
        localStorage.setItem('formaProducts',JSON.stringify(data));
    }
    function saveProduct(product){
        const exists=products.some(p=>p.id===product.id);
        saveProducts(exists?products.map(p=>p.id===product.id?product:p):[...products,product]);
    }
    function deleteProduct(id){
        if(window.confirm('Видалити товар?')){
            saveProducts(products.filter(p=>p.id!==id));
        }
    }
    function addToCart(product){
        setCart(prev=>prev.some(p=>p.id===product.id)
            ?prev.map(p=>p.id===product.id?{...p,quantity:p.quantity+1}:p)
            :[...prev,{...product,quantity:1}]);
    }
    function changeQuantity(id,value){
        setCart(prev=>prev.map(p=>p.id===id
            ?{...p,quantity:p.quantity+value}:p).filter(p=>p.quantity>0));
    }
    return(
        <BrowserRouter>
            <Header count={cart.reduce((sum,p)=>sum+p.quantity,0)}/>
            <main>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/products" element={loading?<p>Завантаження...</p>:error?<p>{error}</p>:
                        <Products products={products} onSave={saveProduct}
                            onDelete={deleteProduct} onAdd={addToCart}/>}/>
                    <Route path="/cart" element={<Cart cart={cart}
                        onChange={changeQuantity} onClear={()=>setCart([])}/>}/>
                    <Route path="*" element={<h1>404 — Сторінку не знайдено</h1>}/>
                </Routes>
            </main>
            <Footer/>
        </BrowserRouter>
    );
}