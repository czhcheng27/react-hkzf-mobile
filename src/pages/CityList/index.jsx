import React, { Component } from 'react';
import { NavBar, Icon } from 'antd-mobile';
import axios from 'axios';
import { List, AutoSizer } from 'react-virtualized'

import { getCurrentCity } from '../../utils';

const list = Array(100).fill('sadsadasd')

function rowRenderer({
  key, // Unique key within array of rows
  index, // Index of row within collection
  isScrolling, // The List is currently being scrolled
  isVisible, // This row is visible within the List (eg it is not an overscanned row)
  style, // Style object to be applied to row (to position it)
}) {
  return (
    <div key={key} style={style}>
      {list[index]} {index}
    </div>
  );
}

export default class CityList extends Component {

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

  getCityList = async () => {
    const result = await axios.get('http://localhost:8080/area/city?level=1')
    // console.log('result', result);
    const { cityList, cityIndex } = this.formatCityData(result.data.body)//[{}, {}, {}, ...]

    const hotResult = await axios.get('http://localhost:8080/area/hot')
    // console.log(hotResult);

    cityList['hot'] = hotResult

    cityIndex.unshift('hot')

    const currentCity = await getCurrentCity()

    cityList['#'] = currentCity

    cityIndex.unshift('#')

    console.log(cityList, cityIndex, currentCity);

  }

  componentDidMount() {
    this.getCityList()
  }

  render() {
    return (
      <div className='citylist' style={{height:'100%', paddingTop:'50px'}}>
        <NavBar
          style={{ backgroundColor: 'rgb(235 235 235)', marginTop:'-50px' }}
          mode="light"
          icon={<Icon type="left" style={{ color: '#333' }} />}
          onLeftClick={() => this.props.history.go(-1)}
        >
          城市列表
        </NavBar>

        <AutoSizer>
          {({ height, width }) => (
            <List
              height={height}
              rowCount={list.length}
              rowHeight={50}
              rowRenderer={rowRenderer}
              width={width}
            />
          )}
        </AutoSizer>
      </div>
    )
  }
}
