
import ProductCard from "../components/ProductCard";
import data from "../data/products";
import "./Products.css"

function Products({searchTerm,selectedCategory})
{
  const filteredProducts = data.filter((product)=>
  product.name.toLowerCase().includes(searchTerm.toLowerCase())
  &&
  (
    selectedCategory === "" || product.category === selectedCategory
  )
  )
  return(
    <div className="products-grid">      
      {        
       filteredProducts.map(product=>(
          <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
          description={product.description}
          specs={product.specs}
          />
        ))
      }
    </div>
  )
}

export default Products;