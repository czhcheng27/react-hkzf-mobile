import React, { Component } from 'react';
import { Carousel, Flex, Grid, WingBlank } from 'antd-mobile';
import axios from 'axios'

import nav1 from '../../assets/images/nav-1.png'
import nav2 from '../../assets/images/nav-2.png'
import nav3 from '../../assets/images/nav-3.png'
import nav4 from '../../assets/images/nav-4.png'
import './index.css'
import { getCurrentCity } from '../../utils';

const navs = [
  {
    id: 1,
    img: nav1,
    title: '整租',
    path: '/home/list'
  },
  {
    id: 2,
    img: nav2,
    title: '合租',
    path: '/home/list'
  },
  {
    id: 3,
    img: nav3,
    title: '地图找房',
    path: '/home/map'
  },
  {
    id: 4,
    img: nav4,
    title: '去出租',
    path: '/home/rent'
  },
]

// navigator.geolocation.getCurrentPosition(position => {
//   console.log('position', position);
// })

export default class Index extends Component {

  state = {
    swipers: [],
    // 轮播图不会自动播放，起始state添加一个标识
    isSwiperLoaded: false,
    groups: [],
    news: [],
    curCityName: ''
  }

  getSwipers = async () => {
    let result = await axios.get('http://localhost:8080/home/swiper')
    // console.log(result);
    this.setState({
      swipers: result.data.body,
      isSwiperLoaded: true
    })
  }

  getGroups = async () => {
    let result = await axios.get('http://localhost:8080/home/groups', {
      params: {
        area: 'AREA|88cff55c-aaa4-e2e0'
      }
    })
    // console.log(result);

    this.setState({
      groups: result.data.body
    })
  }

  getNews = async () => {
    let result = await axios.get('http://localhost:8080/home/news?area=AREA%7C88cff55c-aaa4-e2e0')
    this.setState({
      news: result.data.body
    })
  }

  async componentDidMount() {
    this.getSwipers()
    this.getGroups()
    this.getNews()

    // const curCity = new window.BMapGL.LocalCity()
    // curCity.get(async(data)=>{
    //   // console.log('asd', data);
    //   const result = await axios.get(`http://localhost:8080/area/info?name=${data.name}`)
    //   // console.log(result.data.body.label);

    //   this.setState({
    //     curCityName: result.data.body.label
    //   })
    // })

    const curCityName = await getCurrentCity()
    // console.log(curCityName);

    this.setState({
      curCityName: curCityName.label
    })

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

  renderNews() {
    return this.state.news.map(item => (
      <div className="news-item" key={item.id}>
        <div className="imgwrap">
          <img
            className="img"
            src={`http://localhost:8080${item.imgSrc}`}
            alt=""
          />
        </div>
        <Flex className="content" direction="column" justify="between">
          <h3 className="title">{item.title}</h3>
          <Flex className="info" justify="between">
            <span>{item.from}</span>
            <span>{item.date}</span>
          </Flex>
        </Flex>
      </div>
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

          {/* 搜索框 */}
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
        </div>

        {/* 导航菜单 */}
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

        {/* 租房小组 */}
        <div className='group'>
          <h3 className='group-title'>租房小组<span className='more'>更多</span>
          </h3>

          <Grid
            data={this.state.groups}
            columnNum={2}
            square={false}
            hasLine={false}
            // renderItem={dataItem => (
            //   <div style={{ padding: '12.5px' }}>
            //     <img src={dataItem.icon} style={{ width: '75px', height: '75px' }} alt="" />
            //     <div style={{ color: '#888', fontSize: '14px', marginTop: '12px' }}>
            //       <span>I am title..</span>
            //     </div>
            //   </div>
            // )}
            renderItem={(obj) => (
              <Flex className="group-item" key={obj.id}>

                <div className="desc">
                  <p className="title">{obj.title}</p>
                  <span className="info">{obj.desc}</span>
                </div>
                <img src={`http://localhost:8080${obj.imgSrc}`} alt="" />
              </Flex>
            )}
          />
        </div>

        {/* 最新资讯 */}
        <div className="news">
          <h3 className="group-title">最新资讯</h3>
          <WingBlank size="md">{this.renderNews()}</WingBlank>
        </div>


      </div>
    )
  }
}
