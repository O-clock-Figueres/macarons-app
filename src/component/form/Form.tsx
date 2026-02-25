import { useState } from "react"
import type { IMacaron } from "../../data/macarons"

// Création interface afin de typer la fonction d'ajout de patisserie
interface IProps {
  addMacaron: (macaron: IMacaron) => void
}

export default function Form({ addMacaron }: IProps) {
  //Je crée un state pour manager un input controlé
  const [sweetness, setSweetness] = useState(3)

  //je crée une fonction pour modifier la sweetness à l'interaction input
  function handleSweetnessChange(
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) {
    const value = Number(e.target.value)
    setSweetness(value)
    console.log(sweetness)
  }

  //Fonction d'envoi de formulaire
  //Grâce à la new version de react, je récupère un objet de type FormData sous la variable formData
  function handleSubmit(formData: FormData) {
    //Je récupère les champs qui m'interressent grace à la fonction get
    const flavour = formData.get("flavour") as string
    const color = formData.get("color") as string
    //une fois mes champs récupérés, je crée l'objet macaron à ajouter dasn le tableau
    const newMacaron: IMacaron = {
      id: 9,
      flavour: flavour,
      color: color,
    }
    console.log(`New Macaron created : ${flavour} ${color}`)
    //J'appelle ma fonction d'ajout de patisserie pour modifier mon tableau affiché
    addMacaron(newMacaron)
  }

  return (
    <>
      <h2>Add MAcaron</h2>
      <form action={handleSubmit}>
        <div>
          <label htmlFor="flavour">Flavour</label>
          <input type="text" id="flavour" name="flavour" />
        </div>
        <div>
          <label htmlFor="color">Color</label>
          <input type="text" id="color" name="color" />
        </div>
        <div>
          <label htmlFor="sweetness">Sweetness</label>
          {/* J'ajoute l'attribut "value" qui me permet de set l'input à la valeur du state */}
          <input
            type="range"
            min="1"
            max="5"
            id="sweetness"
            value={sweetness}
            onChange={(e) => handleSweetnessChange(e)}
          />
        </div>
        <button type="submit">Add New Macaron</button>
      </form>
    </>
  )
}
