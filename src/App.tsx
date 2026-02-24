import { useState } from "react"
import "./App.css"
import Footer from "./component/footer/Footer"
import Macaron from "./component/macaron/Macaron"
import MacaronBox from "./component/macaronBox/MacaronBox"
//import OBonCoin from "./component/oBonCoin/OBonCoin"
import data from "./data/macarons"
import FoodDisplay from "./component/foodDisplay/FoodDisplay"
import FoodList from "./component/foodList/FoodList"

function App() {
  const [selectedMacaron, setSelectedMacaron] = useState("")

  //Exercice foodDisplay
  const [currentFood, setCurrentFood] = useState("muffin")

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
              {data.map((macaron) => (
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
