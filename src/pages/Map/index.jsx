import React, { Component } from 'react';
import NavHeader from '../../components/NavHeader';

import './index.css'

export default class Map extends Component {

    componentDidMount() {

        const {label, value} = JSON.parse(localStorage.getItem('hkzf_city'))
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
