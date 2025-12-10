export const ADD_TO_CART = 'ADD_TO_CART';
export const DECREASE_QUANTITY = 'DECREASE_QUANTITY';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';

export const addToCart = (item) => ({
    type: ADD_TO_CART,
    payload: item,
});

export const decreaseQuantity = (id) => ({
    type: DECREASE_QUANTITY,
    payload: id,
});

export const removeFromCart = (id) => ({
    type: REMOVE_FROM_CART,
    payload: id,
});