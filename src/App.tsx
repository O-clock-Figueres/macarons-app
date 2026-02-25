import { useState } from "react"
import "./App.css"
import Footer from "./component/footer/Footer"
import Macaron from "./component/macaron/Macaron"
import MacaronBox from "./component/macaronBox/MacaronBox"
//import OBonCoin from "./component/oBonCoin/OBonCoin"
import data, { type IMacaron } from "./data/macarons"
import FoodDisplay from "./component/foodDisplay/FoodDisplay"
import FoodList from "./component/foodList/FoodList"
import Form from "./component/form/Form"

function App() {
  //création d'un état partagé pour le macaron selectionné
  const [selectedMacaron, setSelectedMacaron] = useState("")

  //Exercice foodDisplay
  const [currentFood, setCurrentFood] = useState("muffin")

  //Je store mes macarons dans un state
  const [macarons, setMacarons] = useState(data)

  //Je crée une fonction qui me permet d'ajouter un macaron à mon tableau
  function addMacaron(newMacaron: IMacaron) {
    //Je crée la boite de macarons mise à jour
    // ATTENTION PRINCIPE IMMUTABILITE !
    // JAMAIS MODIFIER LE STATE DIRECTEMENT
    const newMacaronsBox = [...macarons, newMacaron]
    //je remplace le state macarons par la boite updated
    setMacarons(newMacaronsBox)
  }

  // //type primitif
  // // integer, string, boolean...
  // const number = "hello"
  // const number2 = "hello"
  // console.log(number === number2)

  // //types non primitifs : arrays, objects...
  // const array = ["apple", "banana"]
  // const array2 = array
  // array.push('cherry')
  // console.log(array === array2)

  return (
    <>
      <header className="header">
        <h1 className="header-title">O'Macarons</h1>
      </header>
      <main className="main">
        <h1>Welcome to my Macaron Shop</h1>

        {/* container de macarons */}
        <MacaronBox>
          {data.length > 0 ? (
            <ul>
              {/* Je boucle sur mon tableau de macarons (sous format state) */}
              {macarons.map((macaron) => (
                <li key={macaron.id}>
                  <Macaron
                    flavour={macaron.flavour}
                    color={macaron.color}
                    setSelectedMacaron={setSelectedMacaron}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p>Aucun Macaron dans cette boite</p>
          )}
        </MacaronBox>
        <br />
        <br />
        <br />
        <Form addMacaron={addMacaron} />
        <br />
        <br />
        <br />
      </main>
      <Footer selectedFlavour={selectedMacaron} />
      {/* <OBonCoin /> */}

      <div>
        <FoodDisplay food={currentFood} />
        <FoodList setCurrentFood={setCurrentFood} />
      </div>
    </>
  )
}

export default App
