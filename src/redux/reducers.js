import { ADD_TO_CART, REMOVE_FROM_CART, DECREASE_QUANTITY } from './actions';

const initialState = {
    cartItems: [],
};

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            const item = action.payload;
            const existItem = state.cartItems.find((x) => x.id === item.id);

            if (existItem) {
                return {
                    ...state,
                    cartItems: state.cartItems.map((x) =>
                        x.id === existItem.id ? { ...x, quantity: x.quantity + (item.quantity || 1) } : x
                    ),
                };
            } else {
                return {
                    ...state,
                    cartItems: [...state.cartItems, { ...item, quantity: item.quantity || 1 }],
                };
            }

        case DECREASE_QUANTITY:
            const itemToDec = state.cartItems.find((x) => x.id === action.payload);
            if (itemToDec.quantity === 1) {
                return {
                    ...state,
                    cartItems: state.cartItems.filter((x) => x.id !== action.payload),
                };
            } else {
                return {
                    ...state,
                    cartItems: state.cartItems.map((x) =>
                        x.id === action.payload ? { ...x, quantity: x.quantity - 1 } : x
                    ),
                };
            }

        case REMOVE_FROM_CART:
            return {
                ...state,
                cartItems: state.cartItems.filter((x) => x.id !== action.payload),
            };

        default:
            return state;
    }
};

export default cartReducer;