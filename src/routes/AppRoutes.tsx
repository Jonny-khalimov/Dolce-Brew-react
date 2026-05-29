import { Route, Switch } from 'react-router-dom';
import HomePage from '../app/screens/homePage';
import ProductsPage from '../app/screens/productsPage';
import OrdersPage from '../app/screens/ordersPage';
import MyPage from '../app/screens/myPage';
import { Help } from '../pages/Help/Help';

export function AppRoutes() {
  return (
    <Switch>
      <Route exact path="/" component={HomePage} />
      <Route path="/products" component={ProductsPage} />
      <Route path="/orders" component={OrdersPage} />
      <Route path="/mypage" component={MyPage} />
      <Route path="/help" component={Help} />
    </Switch>
  );
}
