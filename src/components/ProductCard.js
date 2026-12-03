export default function ProductCard({product,onAdd,onDelete,onEdit}){
    return(
        <article className="card">
            {product.image&&<img src={product.image} alt={product.name}/>}
            <span>{product.category}</span>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <h2>{product.price} грн</h2>
            <button onClick={()=>onAdd(product)}>У кошик</button>
            <div className="actions">
                <button onClick={()=>onEdit(product)}>Редагувати</button>
                <button className="delete" onClick={()=>onDelete(product.id)}>Видалити</button>
            </div>
        </article>
    );
}