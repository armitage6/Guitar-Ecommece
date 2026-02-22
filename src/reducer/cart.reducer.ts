import { db } from "../data/db";
import { CartItem, Guitar } from "../types";



export interface CartState {
    data: Guitar[];
    cart: CartItem[];
    length: number;
}

export type CartAction =
    | { type: 'ADD_CART', payload: Guitar }
    | { type: 'DECREASE_CART', payload: CartItem["id"] }
    | { type: 'INCREASE_CART', payload: CartItem["id"] }
    | { type: 'DELETE_CART', payload: CartItem["id"] }
    | { type: 'EMPTY_CART', payload: CartState }

export const initialCarState = (): CartState => {


    return {
        data: db,
        cart: [],
        length: 0
    }

}

const MAX_CART = 5;
const MIN_CART = 0;


export const cartReducer = (state: CartState, action: CartAction): CartState => {

    switch (action.type) {

        case 'ADD_CART': {

            const exist = state.cart.findIndex((item) => item.id === action.payload.id);

            let newCart: CartItem[] = [];

            if (exist >= 0) {
                newCart = state.cart.map((item) => {
                    if (item.id === action.payload.id && item.quantity < MAX_CART) {
                        return {
                            ...item,
                            quantity: item.quantity + 1,
                        }
                    }

                    return item;
                })

            } else {
                newCart = [
                    ...state.cart,
                    { ...action.payload, quantity: 1 }
                ]
            }


            return {
                ...state,
                cart: newCart,
                length: newCart.length

            }
        }

        case 'DECREASE_CART': {

            const updateCart = state.cart.map((item) => {
                if (item.id === action.payload && item.quantity > MIN_CART) {
                    return {
                        ...item,
                        quantity: item.quantity - 1,
                    }
                }

                return item;
            })

            return {
                ...state,
                cart: updateCart,
                length: updateCart.length,
            }
        }

        case 'INCREASE_CART': {

            const updateCart = state.cart.map((item) => {
                if (item.id === action.payload && item.quantity < MAX_CART) {
                    return {
                        ...item,
                        quantity: item.quantity + 1,
                    }
                }

                return item;
            })

            return {
                ...state,
                cart: updateCart,
                length: updateCart.length,
            }
        }
        case 'DELETE_CART': {

            const updateCart = state.cart.filter((item) => item.id !== action.payload);

            return {
                ...state,
                cart: updateCart,
                length: updateCart.length,
            }
        }
        case 'EMPTY_CART': {

            return action.payload;
        }

        default:
            return { ...state }
    }


}