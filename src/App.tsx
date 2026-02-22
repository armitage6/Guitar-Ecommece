import { useReducer } from "react"
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { cartReducer, initialCarState } from "./reducer/cart.reducer"
import type { CartItem, Guitar as GuitarT } from "./types"

function App() {


  const [state, dispatch] = useReducer(cartReducer, initialCarState());


  const { cart } = state

  const handledCickAddCart = (item: GuitarT) => {
    dispatch({ type: 'ADD_CART', payload: item })
  }
  const handledCickDecreaseCart = (id: CartItem["id"]) => {
    dispatch({ type: 'DECREASE_CART', payload: id })
  }
  const handledCickIncreaseCart = (id: CartItem["id"]) => {
    dispatch({ type: 'INCREASE_CART', payload: id })
  }
  const handledCickDeleteCart = (id: CartItem["id"]) => {
    dispatch({ type: 'DELETE_CART', payload: id })
  }
  const handledCickEmptyCart = () => {
    dispatch({ type: 'EMPTY_CART', payload: initialCarState() })
  }

  return (
    <>
      <Header
        cart={cart}
        handledCickDecreaseCart={handledCickDecreaseCart}
        handledCickIncreaseCart={handledCickIncreaseCart}
        handledCickDeleteCart={handledCickDeleteCart}
        handledCickEmptyCart={handledCickEmptyCart}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {state.data.map((guitar) => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              handledCickAddCart={handledCickAddCart}
            />
          ))}

        </div>
      </main>


      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
      </footer>
    </>
  )
}

export default App
