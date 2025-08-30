import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ShoppingListItem {
    id: number;
    name: string;
    quantity: number;
}

interface ShoppingListState {
    items: ShoppingListItem[];
}

const initialState: ShoppingListState = {
    items: [],
};

const shoppingListSlice = createSlice({
    name: 'shoppingList',
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<ShoppingListItem>) => {
            state.items.push(action.payload);
        },
        removeItem: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        updateItem: (state, action: PayloadAction<ShoppingListItem>) => {
            const index = state.items.findIndex(item => item.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },
        clearList: (state) => {
            state.items = [];
        },
    },
});

export const { addItem, removeItem, updateItem, clearList } = shoppingListSlice.actions;

export default shoppingListSlice.reducer;