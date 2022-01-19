import { Button } from 'antd-mobile'
import { BrowserRouter, Link, Route, Switch } from 'react-router-dom';

import Home from './pages/Home';
import CityList from './pages/CityList';

function App() {
  return (
    <BrowserRouter>
      <div className='App'>


        <Switch>
          <Route path='/home' component={Home} />
          <Route path='/citylist' component={CityList} />
        </Switch>

      </div>
    </BrowserRouter>
  );
}

export default App;
