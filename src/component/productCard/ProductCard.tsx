export interface IProduct {
  title: string
  state: string
  price: number
}

export default function ProductCard({ title, state, price }: IProduct) {
  return (
    <article>
      <h2>{title}</h2>
      <div>
        <div>État : {state}</div>
        <div>{price}€</div>
      </div>
    </article>
  )
}
