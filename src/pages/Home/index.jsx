import React, { Component } from 'react';
import { Route, Switch } from 'react-router-dom';
import { TabBar, Flex } from 'antd-mobile';
import PubSub from 'pubsub-js';

import './index.css'
import Index from '../Index';
import HouseList from '../HouseList';
import News from '../News';
import Profile from '../Profile';

const tabItems = [
  {
    title: '首页',
    icon: 'icon-ind',
    path: '/home'
  },
  {
    title: '找房',
    icon: 'icon-findHouse',
    path: '/home/list'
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
    selectedTab: this.props.location.pathname,
    curCityName: ''
  };

  componentDidMount(){
    PubSub.subscribe('curCityName', (_,curCityName) => {
      this.setState({
        curCityName
      })
    })
  }

  componentDidUpdate(preProps) {
    // console.log(preProps);
    // console.log(this.props);
    if (preProps.location.pathname !== this.props.location.pathname) {
      this.setState({ selectedTab: this.props.location.pathname })
    }
  }

  render() {

    const url = this.props.location.pathname
    // console.log(this.props.location.pathname);
    return <div className='home'>

      {
        url === '/home' ? 

        // 搜索框
        <Flex className="search-box">
        {/* 左侧白色区域 */}
        <Flex className="search">
          {/* 位置 */}
          <div
            className="location"
            onClick={() => this.props.history.push('/citylist')}
          >
            <span className="name">{this.state.curCityName}</span>
            <i className="iconfont icon-arrow" />
          </div>

          {/* 搜索表单 */}
          <div
            className="form"
            onClick={() => this.props.history.push('/search')}
          >
            <i className="iconfont icon-seach" />
            <span className="text">请输入小区或地址</span>
          </div>
        </Flex>
        {/* 右侧地图图标 */}
        <i
          className="iconfont icon-map"
          onClick={() => this.props.history.push('/map')}
        />
      </Flex>
        : ''
      }
      
      <Switch>
        <Route exact path='/home' component={Index} />
        <Route path='/home/list' component={HouseList} />
        <Route path='/home/news' component={News} />
        <Route path='/home/profile' component={Profile} />
      </Switch>

      {/* tabbar */}

      <TabBar
        tintColor="#ebebeb"
        barTintColor="#21b97a"
        unselectedTintColor='black'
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
