import React,{useEffect,useState}from 'react';
import axios from 'axios';  

const Product = () => {

    const[products,setProducts]=useState([])

    useEffect(()=>{
        axios.get('https://fakestoreapi.com/products')
        .then(response =>{
            console.log('Products fetched:',response.data);
            setProducts(response.data);
        })
        .catch(error=>{
            console.error('Error fetching products:',error);
        });
    },[]);
  return (
    <div>
        <h2>productlist</h2>
        {products.map(product=>(
            <div key={product.id} style={{border:'1px solid gray',margin:'10px',padding:'10px'}}>
                <h3>{product.title}</h3>
                <h2>{product.description}</h2>
                <p>Price: ${product.price}</p>
                <img src={product.image} alt={product.title} style={{width:'100px',height:'100px'}}/>
            </div>
        ))}
    </div>
  )
}

export default Product
