import {useState,useMemo} from 'react';
import ProductCard from '../components/ProductCard';
import ProductForm from '../components/ProductForm';
export default function Products({products,onAdd,onSave,onDelete}){
    const [category,setCategory]=useState('');
    const [search,setSearch]=useState('');
    const [showForm,setShowForm]=useState(false);
    const [editing,setEditing]=useState(null);
    const filtered=useMemo(()=>products.filter(p=>
        (!category||p.category===category)&&
        p.name.toLowerCase().includes(search.toLowerCase())
    ),[products,category,search]);
    function edit(product){
        setEditing(product);
        setShowForm(true);
    }
    function save(product){
        onSave(product);
        setShowForm(false);
    }
    return(
        <>
            <h1>Каталог товарів</h1>
            <button onClick={()=>edit(null)}>+ Додати товар</button>
            {showForm&&<ProductForm key={editing?.id??'new'} product={editing}
                onSave={save} onCancel={()=>setShowForm(false)}/>}
            <div className="filters">
                <input placeholder="Пошук товару" value={search} onChange={e=>setSearch(e.target.value)}/>
                <select value={category} onChange={e=>setCategory(e.target.value)}>
                    <option value="">Усі категорії</option>
                    <option>Одяг</option>
                    <option>Взуття</option>
                    <option>Інвентар</option>
                    <option>Аксесуари</option>
                </select>
            </div>
            <div className="products">
                {filtered.map(p=><ProductCard key={p.id} product={p}
                    onAdd={onAdd} onEdit={edit} onDelete={onDelete}/>)}
            </div>
            {!filtered.length&&<p>Товарів не знайдено</p>}
        </>
    );
}