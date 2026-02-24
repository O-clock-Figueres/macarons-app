const pastries = ["muffin", "nougat", "macaron", "cupcake", "pop-corn"]

function FoodList({
  setCurrentFood,
}: {
  setCurrentFood: (food: string) => void
}) {
  function handleCurrentFoodClick(food: string) {
    setCurrentFood(food)
  }

  return (
    <div>
      {pastries.map((food) => (
        <button
          key={food}
          onClick={() => handleCurrentFoodClick(food)}
          type="button"
        >
          {food}
        </button>
      ))}
    </div>
  )
}
export default FoodList
