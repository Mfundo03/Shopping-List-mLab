import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchShoppingList, selectShoppingList } from '../../features/shoppingListSlice';
import ShoppingListItem from './ShoppingListItem';

const ShoppingList: React.FC = () => {
    const dispatch = useDispatch();
    const shoppingList = useSelector(selectShoppingList);

    useEffect(() => {
        dispatch(fetchShoppingList());
    }, [dispatch]);

    return (
        <div>
            <h1>Shopping List</h1>
            <ul>
                {shoppingList.map(item => (
                    <ShoppingListItem key={item.id} item={item} />
                ))}
            </ul>
        </div>
    );
};

export default ShoppingList;