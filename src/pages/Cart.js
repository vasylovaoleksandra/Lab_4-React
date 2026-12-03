export default function Cart({cart,onChange,onClear}){
    const total=cart.reduce((sum,p)=>sum+p.price*p.quantity,0);
    return(
        <>
            <h1>Кошик</h1>
            {!cart.length&&<p>Ваш кошик порожній</p>}
            {cart.map(p=>
                <div className="cart-item" key={p.id}>
                    {p.image&&<img src={p.image} alt={p.name}/>}
                    <h3>{p.name}</h3>
                    <p>{p.price} грн</p>
                    <button onClick={()=>onChange(p.id,-1)}>-</button>
                    <span>{p.quantity}</span>
                    <button onClick={()=>onChange(p.id,1)}>+</button>
                    <button className="delete" onClick={()=>onChange(p.id,-p.quantity)}>Видалити</button>
                </div>
            )}
            <h2>Загальна сума: {total} грн</h2>
            {!!cart.length&&<button onClick={onClear}>Очистити кошик</button>}
        </>
    );
}