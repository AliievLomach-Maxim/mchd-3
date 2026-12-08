import './App.css'
import products from '../product-db.json'
import ProductCard from './components/ProductCard/ProductCard'

function App() {
  const isOnline = false
  return (
    <>
      {false}
      {undefined}
      {null}
      {''}

      {isOnline ? <p>Online</p> : <p>Offline</p>}

      <ProductCard productObj={products[2]} individual={true} />
      <ProductCard productObj={products[2]} individual={true} />
      <ProductCard productObj={products[2]} individual={true} />
      <ProductCard productObj={products[2]} individual={true} />
      <ProductCard productObj={products[2]} individual={true} />
      <ProductCard productObj={products[2]} individual={true} />
      <hr />
      {/* {products.map((pr) => {
        return <ProductCard productObj={pr} key={pr.id} id={pr.id} />
      })} */}
      {products.map((pr) => (
        <ProductCard productObj={pr} key={pr.id} id={pr.id} />
      ))}
    </>
  )
}

export default App

// const someFn = (params) => { return `Name: ${params.name}, age:${params.age}` }
// someFn({name:'Alex',age:10})
// someFn({age:2,name:'Bob'})
// someFn(3)

// const first = () => {
//   // return 10 ? 'test' : 'NAN'
//   return 0 && 'test'
// }
