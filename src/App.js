import { Button } from 'antd-mobile'
import { BrowserRouter, Link, Route, Switch } from 'react-router-dom';

import Home from './pages/Home';
import CityList from './pages/CityList';
import { Redirect } from 'react-router-dom/cjs/react-router-dom.min';

function App() {
  return (
    <BrowserRouter>
      <div className='App'>


        <Switch>
          <Route path='/home' component={Home} />
          <Route path='/citylist' component={CityList} />
          {/* 重定向，默认跳转到/home */}
          <Route exact path='' render={() => <Redirect to='/home' />} />
        </Switch>

      </div>
    </BrowserRouter>
  );
}

export default App;
