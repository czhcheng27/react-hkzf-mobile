import React, { Component } from 'react';
import NavHeader from '../../components/NavHeader';

import './index.css'

const textStyle = {
    cursor: 'pointer',
    border: '0px solid rgb(255, 0, 0)',
    padding: '0px',
    whiteSpace: 'nowrap',
    fontSize: '12px',
    color: 'rgb(255, 255, 255)',
    textAlign: 'center'
  }

export default class Map extends Component {

    componentDidMount() {

        const { label, value } = JSON.parse(localStorage.getItem('hkzf_city'))
        // console.log(label, value);
        var map = new window.BMapGL.Map("container")
        var point = new window.BMapGL.Point(116.404, 39.915);
        map.centerAndZoom(point, 15);

        //创建地址解析器实例
        var myGeo = new window.BMapGL.Geocoder();
        // 将地址解析结果显示在地图上，并调整地图视野
        myGeo.getPoint(label, function (point) {
            if (point) {
                map.centerAndZoom(point, 11);
                // map.addOverlay(new window.BMapGL.Marker(point, { title: label }))
                map.addControl(new window.BMapGL.ScaleControl());
                map.addControl(new window.BMapGL.ZoomControl());

                var opts = {
                    position: point, // 指定文本标注所在的地理位置
                    offset: new window.BMapGL.Size(30, -30) // 设置文本偏移量
                };
                // 创建文本标注对象
                var text = new window.BMapGL.Label('', opts);
                text.setContent(
            `<div class='bubble'>
              <p class='name'>浦东</p>
              <p>99套</p>
            </div>`
          )
                // 自定义文本标注样式
                text.setStyle(textStyle);
                map.addOverlay(text);
            } else {
                alert('您选择的地址没有解析到结果！');
            }
        }, label)


    }
    render() {
        return (
            <div className='map'>

                <NavHeader>地图找房</NavHeader>

                <div id='container'>

                </div>
            </div>
        )
    }
}
