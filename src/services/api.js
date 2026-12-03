import axios from 'axios';
export async function getProducts(){
    try{
        const response=await axios.get('https://lab-3-angular.onrender.com/products',{timeout:15000});
        return response.data;
    }catch{
        const response=await axios.get('/products.json');
        return response.data.products;
    }
}