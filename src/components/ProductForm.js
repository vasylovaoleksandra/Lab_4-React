import {useState} from 'react';
export default function ProductForm({product,onSave,onCancel}){
    const [form,setForm]=useState(product||{
        name:'',category:'Одяг',price:'',description:'',image:''
    });
    function change(e){
        setForm({...form,[e.target.name]:e.target.value});
    }
    function submit(e){
        e.preventDefault();
        if(!form.name.trim()||Number(form.price)<=0) return;
        onSave({...form,price:Number(form.price),id:form.id??Date.now()});
    }
    return(
        <form onSubmit={submit}>
            <h2>{product?'Редагування':'Додавання'} товару</h2>
            <input name="name" placeholder="Назва" value={form.name} onChange={change} required/>
            <select name="category" value={form.category} onChange={change}>
                <option>Одяг</option>
                <option>Взуття</option>
                <option>Інвентар</option>
                <option>Аксесуари</option>
            </select>
            <input name="price" type="number" min="1" placeholder="Ціна" value={form.price} onChange={change} required/>
            <textarea name="description" placeholder="Опис" value={form.description} onChange={change}/>
            <input name="image" placeholder="images/1.jpg" value={form.image||''} onChange={change}/>
            <button type="submit">Зберегти</button>
            <button type="button" onClick={onCancel}>Скасувати</button>
        </form>
    );
}