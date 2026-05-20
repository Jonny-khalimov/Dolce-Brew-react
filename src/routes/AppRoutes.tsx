import { Route, Switch } from 'react-router-dom';
import { Home } from '../pages/Home/Home';
import { Products } from '../pages/Products/Products';
import { Orders } from '../pages/Orders/Orders';
import { MyPage } from '../pages/MyPage/MyPage';
import { Help } from '../pages/Help/Help';

export function AppRoutes() {
  return (
    <Switch>
      <Route exact path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/orders" component={Orders} />
      <Route path="/mypage" component={MyPage} />
      <Route path="/help" component={Help} />
    </Switch>
  );
}
