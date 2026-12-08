// const ProductCard = ({ individual, productObj }) => {
const ProductCard = (props) => {
  console.log('props', props)
  const { individual, productObj } = props
  return (
    <div>
      {individual && <h1>TOP 1</h1>}
      <h1>Title: {productObj.title}</h1>
      {/* <p>{productObj.rating > 3 ? 'Nice' : 'So-so'}</p> */}
      <p>{productObj.rating > 3 && 'Nice'}</p>
      <p>!!!!!! {productObj.category}</p>
      <p>brand: {productObj.brand}</p>
      <p>description: {productObj.description}</p>
      <p>price: {productObj.price}$</p>
      <hr />
      {productObj.id === 4 && <div>TEST</div>}
    </div>
  )
}

export default ProductCard
