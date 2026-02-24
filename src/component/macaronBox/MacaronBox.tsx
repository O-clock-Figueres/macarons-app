interface IProps {
  children?: React.ReactNode
}

export default function MacaronBox({ children }: IProps) {
  return (
    <section>
      <h2>J'ai dans ma boite de macarons</h2>
      {children}
    </section>
  )
}
