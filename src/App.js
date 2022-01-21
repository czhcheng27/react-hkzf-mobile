import { Route, Switch } from 'react-router-dom';

import Home from './pages/Home';
import CityList from './pages/CityList';
import Map from './pages/Map';
import { Redirect } from 'react-router-dom/cjs/react-router-dom.min';

function App() {
  return (
    
      <div className='App'>


        <Switch>
          <Route path='/home' component={Home} />
          <Route path='/citylist' component={CityList} />
          <Route path='/map' component={Map} />
          {/* 重定向，默认跳转到/home */}
          <Route exact path='' render={() => <Redirect to='/home' />} />
        </Switch>

      </div>
  );
}

export default App;
