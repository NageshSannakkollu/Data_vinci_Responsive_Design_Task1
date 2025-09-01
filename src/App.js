import React, { Component } from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import HomePage from './components/HomePage'
import CartContext from './context/CartContext'
import NotFound from './components/NotFound'


class App extends Component {
  state = {
    cartList: [],
  }

  addCartItem = product => {
    this.setState(prevState => ({cartList: [...prevState.cartList, product]}))
  }

  deleteCartItem = () => {}

  render() {
    const {cartList} = this.state

    return (
      <BrowserRouter>
        <CartContext.Provider
          value={{
            cartList,
            addCartItem: this.addCartItem,
            deleteCartItem: this.deleteCartItem,
          }}
        >
          <Routes>
            <Route exact path="/" element={<HomePage/>}/>
            <Route path='*' element={<NotFound/>} />
          </Routes>
        </CartContext.Provider>
      </BrowserRouter>
    )
  }
}

export default App