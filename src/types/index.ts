export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

export interface Profile {
  userId: number;
  firstName: string;
  lastName: string;
  bio?: string;
}

export interface ShoppingListItem {
  id: number;
  userId: number;
  name: string;
  quantity: number;
  purchased: boolean;
}

export interface ShoppingList {
  userId: number;
  items: ShoppingListItem[];
}