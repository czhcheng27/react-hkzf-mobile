import React, { Component } from 'react';
import { Route, Switch } from 'react-router-dom';
import { TabBar } from 'antd-mobile';

import './index.css'
import Index from '../Index';
import HouseList from '../HouseList';
import News from '../News';
import Profile from '../Profile';

const tabItems = [
  {
    title: '首页',
    icon: 'icon-ind',
    path: '/home/index'
  },
  {
    title: '找房',
    icon: 'icon-findHouse',
    path: '/home/houselist'
  },
  {
    title: '资讯',
    icon: 'icon-infom',
    path: '/home/news'
  },
  {
    title: '我的',
    icon: 'icon-my',
    path: '/home/profile'
  }
]

export default class Home extends Component {

  state = {
    // 控制默认选中
    selectedTab: this.props.location.pathname
  };



  render() {

    // console.log(this.props.location.pathname);
    return <div className='home'>

      <Switch>
        <Route path='/home/index' component={Index} />
        <Route path='/home/houselist' component={HouseList} />
        <Route path='/home/news' component={News} />
        <Route path='/home/profile' component={Profile} />
      </Switch>

      {/* tabbar */}

      <TabBar
        tintColor="#21b97a"
        barTintColor="white"
        noRenderContent={true}
      >

        {
          tabItems.map((obj) => {
            return (
              <TabBar.Item
                title={obj.title}
                key={obj.title}
                icon={<i className={`iconfont ${obj.icon}`} />}
                selectedIcon={<i className={`iconfont ${obj.icon}`} />}
                selected={this.state.selectedTab === obj.path}
                onPress={() => {
                  this.setState({
                    selectedTab: obj.path,
                  });
                  this.props.history.push(obj.path)
                }}
              >
              </TabBar.Item>
            )
          })
        }
        
      </TabBar>
    </div>
  }
}
