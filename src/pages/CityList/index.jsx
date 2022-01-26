import React, { Component } from 'react';
import { Toast } from 'antd-mobile';
import axios from 'axios';
import { List, AutoSizer } from 'react-virtualized'

import { getCurrentCity } from '../../utils';
import './index.css'
import NavHeader from '../../components/NavHeader';


const titleHeight = 36
const cityHeight = 50

const HOUSE_CITY = ['北京', '上海', '广州', '深圳']

export default class CityList extends Component {

  constructor(props){
    super(props)
    this.state = {
      cityList: {},
      cityIndex: [],
      activeIndex: 0
    }

    this.cityListComponent = React.createRef()
  }
  //渲染城市列表数据格式：{a:[{}, {}, ...], b:[{}, {}, ...], ...}
  //渲染索引的格式：['a', 'b', 'c', ...]
  formatCityData = (list) => {
    //传入list格式：[{}, {}, ...]
    //{label: '北京', value: 'AREA|88cff55c-aaa4-e2e0', pinyin: 'beijing', short: 'bj'}

    let cityList = {}

    list.forEach(obj => {
      //得到各城市首字母
      const first = obj.short.substr(0, 1)
      // console.log(first);

      //判断citylist中是否有该分类
      if (cityList[first]) {
        //有就往里push数据
        cityList[first].push(obj)
      } else {
        //没有就创建一个数组，然后把城市信息添加到里面
        cityList[first] = [obj]
      }

    });

    // console.log(cityList);

    const cityIndex = Object.keys(cityList).sort()

    // console.log(cityIndex);

    return { cityList, cityIndex }

  }

  formatCityIndex = (letter) => {
    switch (letter) {
      case '#':
        return '当前定位'
      case 'hot':
        return '热门城市'

      default:
        return letter.toUpperCase()
    }
  }

  getCityList = async () => {
    Toast.loading('加载中...', 0, null, false)
    const result = await axios.get('http://localhost:8080/area/city?level=1')
    // console.log('result', result);
    Toast.hide()
    const { cityList, cityIndex } = this.formatCityData(result.data.body)//[{}, {}, {}, ...]

    const hotResult = await axios.get('http://localhost:8080/area/hot')
    // console.log(hotResult);

    cityList['hot'] = hotResult.data.body

    cityIndex.unshift('hot')

    const currentCity = await getCurrentCity()
    // console.log(currentCity);

    cityList['#'] = [currentCity]

    cityIndex.unshift('#')

    // console.log(cityList, cityIndex, currentCity);

    this.setState({ cityList, cityIndex })

    this.cityListComponent.current.measureAllRows()

  }

  getRowHeight = ({ index }) => {
    // console.log(index);
    const { cityList, cityIndex } = this.state
    // console.log(cityList);
    // console.log(cityList[cityIndex[index]]);
    let cityNumber = cityList[cityIndex[index]].length
    // console.log(cityNumber);
    let result = titleHeight + cityNumber * cityHeight
    // console.log(result);
    //動態高度：titleHeight + 城市數量*cityHeight
    return result
  }

  // 左侧城市列表排版
  rowRenderer = ({
    key, // Unique key within array of rows
    index, // Index of row within collection
    isScrolling, // The List is currently being scrolled
    isVisible, // This row is visible within the List (eg it is not an overscanned row)
    style, // Style object to be applied to row (to position it)
  }) => {
    const { cityIndex, cityList } = this.state
    // console.log(cityIndex);
    const letter = cityIndex[index]
    // console.log(cityList[letter]);
    return (
      <div key={key} style={style} className='city'>
        <div className="title">{this.formatCityIndex(letter)}</div>
        {
          cityList[letter].map((obj) => {
            return (
              <div 
                className="name" 
                key={obj.value}
                onClick={() => this.changeCity(obj)}
                >{obj.label}</div>
            )
          })
        }

      </div>
    );
  }

  changeCity = ({ label, value }) => {
    // console.log(city);
    if(HOUSE_CITY.indexOf(label) > -1){
      localStorage.setItem('hkzf_city', JSON.stringify({ label, value }))
      this.props.history.go(-1)
    }else{
      Toast.info('该城市暂无房源数据', 1.5, null, false)
    }
  }

  onRowsRendered = ({startIndex}) => {
    console.log(startIndex);
    if(this.state.activeIndex !== startIndex){
      this.setState({
        activeIndex: startIndex
      })
    }
  }

  renderIndex = () => {
    const { cityIndex, activeIndex } = this.state
    // console.log('asd')
    return cityIndex.map((item, index) => (
      <li 
        className="city-index-item" 
        key={item}
        onClick={() => {
          this.cityListComponent.current.scrollToRow(index)
        }}
        >
        <span className={activeIndex === index ? 'index-active' : ''}>
          {item === 'hot' ? '热' : item.toUpperCase()}
        </span>
      </li>
    ))
  }

  componentDidMount() {
    this.getCityList()
  }

  render() {
    return (
      <div className='citylist' style={{ height: '100%', paddingTop: '50px' }}>
        {/* <NavBar
          className='navbar'
          // style={{ backgroundColor: 'rgb(235 235 235)', marginTop: '-50px' }}
          mode="light"
          icon={<Icon type="left" style={{ color: '#333' }} />}
          onLeftClick={() => this.props.history.go(-1)}
        >
          城市列表
        </NavBar> */}
        <NavHeader
          // onLeftClick = {() => {
          //   console.log('asd');
          //   alert('asd')
          // }}
        >城市列表</NavHeader>

        <AutoSizer>
          {({ height, width }) => (
            <List
              ref={this.cityListComponent}
              height={height}
              rowCount={this.state.cityIndex.length}
              rowHeight={this.getRowHeight}
              rowRenderer={this.rowRenderer}
              onRowsRendered={this.onRowsRendered}
              width={width}
              scrollToAlignment='start'
            />
          )}
        </AutoSizer>

        {/* 右侧索引 */}
        <div className="city-index">
          {this.renderIndex()}
        </div>
      </div>
    )
  }
}
