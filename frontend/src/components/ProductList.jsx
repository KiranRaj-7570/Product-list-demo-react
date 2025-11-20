import { useEffect, useState } from 'react'

const ProductList = () => {
    const [products, setProducts] = useState([])

    useEffect(()=>{
        fetch('http://localhost:5000/api/products')
        .then((res)=>res.json())
        .then((data)=>setProducts(data))
    },[])
  return (
    <div>
        <ul>
            {products.map((p)=>(
                <li key={p.id}>
                    {p.name} - Rs.{p.price}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default ProductList