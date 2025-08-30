import React from 'react';
import { useDispatch } from 'react-redux';
import { removeItem } from '../../features/shoppingListSlice';
import { ShoppingListItemProps } from '../../types';

const ShoppingListItem: React.FC<ShoppingListItemProps> = ({ item }) => {
    const dispatch = useDispatch();

    const handleRemove = () => {
        dispatch(removeItem(item.id));
    };

    return (
        <div className="shopping-list-item">
            <span>{item.name}</span>
            <button onClick={handleRemove}>Remove</button>
        </div>
    );
};

export default ShoppingListItem;