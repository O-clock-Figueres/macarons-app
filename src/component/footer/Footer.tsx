import { useState } from "react"

export default function Footer({
  selectedFlavour,
}: {
  selectedFlavour: string
}) {
  const [like, setLike] = useState(0)

  function handleLikeClick() {
    setLike((oldLike) => oldLike + 1)
  }

  return (
    <footer>
      <p>
        {" "}
        {selectedFlavour
          ? `Macaron selectionné : ${selectedFlavour}`
          : "Aucn macaron selectionné"}{" "}
      </p>
      <button onClick={handleLikeClick}>🔥 : {like} </button>
    </footer>
  )
}
