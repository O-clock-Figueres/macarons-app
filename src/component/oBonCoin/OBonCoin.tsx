import type { IProduct } from "../productCard/ProductCard"
import ProductCard from "../productCard/ProductCard"
import "./style.css"

export default function OBonCoin() {
  const productArray: IProduct[] = [
    {
      title: "Tricycle pour enfants",
      state: "bon état",
      price: 250,
    },
    {
      title: 'Livre "La cuisine pour les nuls"',
      state: "abimé",
      price: 15,
    },
    {
      title: "Chapeau melon pour chat",
      state: "neuf",
      price: 10,
    },
    {
      title: "Pokemon Rouge Feu",
      state: "neuf",
      price: 19.99,
    },
  ]

  return (
    <>
      <h1>Le bon O'coin</h1>

      <ul>
        {productArray.map((product) => (
          <li key={product.title}>
            <ProductCard
              title={product.title}
              state={product.state}
              price={product.price}
            />
          </li>
        ))}
      </ul>
    </>
  )
}
