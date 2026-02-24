import { useState } from "react"
import "./macaron.css"

interface MacaronI {
  id: number
  flavour: string
  color: string
  setSelectedMacaron: (flavour: string) => void
}

export default function Macaron({
  flavour,
  color,
  setSelectedMacaron,
}: Omit<MacaronI, "id">) {
  function handleMacaronSelection() {
    console.log("macaron " + flavour + " selected")
    setSelectedMacaron(flavour)
  }

  const [like, setLike] = useState(0)

  function handleLikeClick() {
    setLike((oldLike) => oldLike + 1)
  }

  return (
    <div className="macaron">
      <button
        type="button"
        className="macaron__like"
        onClick={handleMacaronSelection}
        // changement de la couleur avec du CSS-in-JS
        style={{ backgroundColor: color }}
      >
        Macaron {flavour}
      </button>
      <button onClick={handleLikeClick}>🔥 : {like}</button>
    </div>
  )
}
