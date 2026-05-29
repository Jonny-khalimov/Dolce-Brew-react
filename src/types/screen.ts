import { Member } from "./member";
import { Order } from "./order";
import { Product } from "./product";

/** React App State **/
export interface AppRootState {
    homePage: HomePageState;
    productsPage:ProductsPageState
    ordersPage:OrdersPageState;
    myPage: MyPageState;
}
/** HOMEPAGE **/
export interface HomePageState{
    popularDishes: Product [];
    newDishes: Product [];
    topUsers: Member [];
}

/** PRODUCTS PAGE **/
export interface ProductsPageState {
    coffeeShop: Member | null;
    chosenProduct: Product | null;
    products: Product[];
}

/** ORDERS PAGE **/
    export interface OrdersPageState {
        pausedOrders:Order[];
        processOrders:Order[];
        finishedOrders:Order[];
}

/** MY PAGE **/
export interface MyPageState {
    authMember: Member | null;
}