import React, { Component } from 'react';
import { Carousel, Flex, WhiteSpace } from 'antd-mobile';
import axios from 'axios'

import nav1 from '../../assets/images/nav-1.png'
import nav2 from '../../assets/images/nav-2.png'
import nav3 from '../../assets/images/nav-3.png'
import nav4 from '../../assets/images/nav-4.png'
import './index.css'

const navs = [
  {
    id: 1,
    img: nav1,
    title: '整租',
    path: '/home/list'
  },
  {
    id: 1,
    img: nav2,
    title: '合租',
    path: '/home/share'
  },
  {
    id: 1,
    img: nav3,
    title: '地图找房',
    path: '/home/map'
  },
  {
    id: 1,
    img: nav4,
    title: '去出租',
    path: '/home/rent'
  },
]

export default class Index extends Component {

  state = {
    swipers: [],
    // 轮播图不会自动播放，起始state添加一个标识
    isSwiperLoaded: false
  }

  getSwipers = async () => {
    let result = await axios.get('http://localhost:8080/home/swiper')
    // console.log(result);
    this.setState({
      swipers: result.data.body,
      isSwiperLoaded: true
    })
  }

  componentDidMount() {
    this.getSwipers()
  }

  // 渲染轮播图结构
  renderSwipers() {
    return this.state.swipers.map(item => (
      <a
        key={item.id}
        href="http://itcast.cn"
        style={{
          display: 'inline-block',
          width: '100%',
          height: 212
        }}
      >
        <img
          src={`http://localhost:8080${item.imgSrc}`}
          alt=""
          style={{ width: '100%', verticalAlign: 'top' }}
        />
      </a>
    ))
  }


  render() {
    return (
      <div className='index'>

        {/* 轮播图 */}
        <div className="swiper">
          {this.state.isSwiperLoaded ? (
            <Carousel autoplay infinite autoplayInterval={2500}>
              {this.renderSwipers()}
            </Carousel>
          ) : (
            ''
          )}
        </div>


        <Flex className='nav'>
          {
            navs.map((obj) => {
              return (
                <Flex.Item
                  key={obj.id}
                  onClick={() => this.props.history.push(obj.path)}
                >
                  <img src={obj.img} />
                  <h2>{obj.title}</h2>
                </Flex.Item>
              )
            })
          }

        </Flex>
        <WhiteSpace size="lg" />
      </div>
    )
  }
}
