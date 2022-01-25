import { Toast } from 'antd-mobile';
import axios from 'axios';
import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import NavHeader from '../../components/NavHeader';

import './index.css'

const labelStyle = {
    cursor: 'pointer',
    border: '0px solid rgb(255, 0, 0)',
    padding: '0px',
    whiteSpace: 'nowrap',
    fontSize: '12px',
    color: 'rgb(255, 255, 255)',
    textAlign: 'center'
}

export default class Map extends Component {

    state = {
        // 小区下的房源列表
        housesList: [],
        // 表示是否展示房源列表
        isShowList: false
    }

    componentDidMount() {

        const { label, value } = JSON.parse(localStorage.getItem('hkzf_city'))
        // console.log(label, value);
        var map = new window.BMapGL.Map("container")

        //能够在其他方法中通过 this 来获取到地图对象
        this.map = map

        var point = new window.BMapGL.Point(116.404, 39.915);
        map.centerAndZoom(point, 15);

        //创建地址解析器实例
        var myGeo = new window.BMapGL.Geocoder();
        // 将地址解析结果显示在地图上，并调整地图视野
        myGeo.getPoint(label, async (point) => {
            if (point) {
                map.centerAndZoom(point, 11);
                // map.addOverlay(new window.BMapGL.Marker(point, { title: label }))
                map.addControl(new window.BMapGL.ScaleControl());
                map.addControl(new window.BMapGL.ZoomControl());

                // 调用 renderOverlays 方法
                this.renderOverlays(value)

                // const res = await axios.get(`http://localhost:8080/area/map?id=${value}`);
                // // console.log(res);

                // res.data.body.forEach((item) => {
                //     const { coord: { latitude, longitude }, label: areaName, count, value } = item
                //     // 创建文本标注对象
                //     const areaPoint = new window.BMapGL.Point(longitude, latitude)
                //     var text = new window.BMapGL.Label('', {
                //         position: areaPoint,
                //         offset: new window.BMapGL.Size(30, -30)
                //     });

                //     //给text对象添加一个唯一标识
                //     text.id = value

                //     text.setContent(
                //         `<div class='bubble'>
                //             <p class='name'>${areaName}</p>
                //             <p>${count}套</p>
                //         </div>`
                //     );
                //     // 自定义文本标注样式
                //     text.setStyle(textStyle);

                //     text.addEventListener('click', () => {
                //         console.log(text.id, areaPoint);
                //         map.centerAndZoom(areaPoint, 13);

                //         map.clearOverlays()
                //     })

                //     map.addOverlay(text);
                // })


            } else {
                alert('您选择的地址没有解析到结果！');
            }
        }, label)

        // 给地图绑定移动事件
        map.addEventListener('movestart', () => {
            // console.log('movestart')
            if (this.state.isShowList) {
                this.setState({
                    isShowList: false
                })
            }
        })
    }


    // 渲染覆盖物入口
    // 1 接收区域 id 参数，获取该区域下的房源数据
    // 2 获取房源类型以及下级地图缩放级别
    async renderOverlays(id) {

        try {
            //开启loading
            Toast.loading('加载中...', 0, null, false)

            const res = await axios.get(`http://localhost:8080/area/map?id=${id}`)
            // console.log('renderOverlays 获取到的数据：', res)

            //关闭loading
            Toast.hide()

            const data = res.data.body
            // 调用 getTypeAndZoom 方法获取级别和类型
            const { nextZoom, type } = this.getTypeAndZoom()
            data.forEach(item => {
                // 创建覆盖物
                this.createOverlays(item, nextZoom, type)
            })
        }

        catch (e) {
            //关闭loading
            Toast.hide()
        }

    }

    // 计算要绘制的覆盖物类型和下一个缩放级别
    // 区   -> 11 ，范围：>=10 <12
    // 镇   -> 13 ，范围：>=12 <14
    // 小区 -> 15 ，范围：>=14 <16
    getTypeAndZoom() {
        // 调用地图的 getZoom() 方法，来获取当前缩放级别
        const zoom = this.map.getZoom()
        let nextZoom, type

        // console.log('当前地图缩放级别：', zoom)
        if (zoom >= 10 && zoom < 12) {
            // 区
            // 下一个缩放级别
            nextZoom = 13
            // circle 表示绘制圆形覆盖物（区、镇）
            type = 'circle'
        } else if (zoom >= 12 && zoom < 14) {
            // 镇
            nextZoom = 15
            type = 'circle'
        } else if (zoom >= 14 && zoom < 16) {
            // 小区
            type = 'rect'
        }

        return {
            nextZoom,
            type
        }
    }


    // 创建覆盖物
    createOverlays(data, zoom, type) {
        const {
            coord: { longitude, latitude },
            label: areaName,
            count,
            value
        } = data

        // 创建坐标对象
        const areaPoint = new window.BMapGL.Point(longitude, latitude)

        if (type === 'circle') {
            // 区或镇
            this.createCircle(areaPoint, areaName, count, value, zoom)
        } else {
            // 小区
            this.createRect(areaPoint, areaName, count, value)
        }
    }

    // 创建区、镇覆盖物
    createCircle(point, name, count, id, zoom) {
        // 创建覆盖物
        const label = new window.BMapGL.Label('', {
            position: point,
            offset: new window.BMapGL.Size(-35, -35)
        })

        // 给 label 对象添加一个唯一标识
        label.id = id

        // 设置房源覆盖物内容
        label.setContent(`
          <div class="bubble">
            <p class="name">${name}</p>
            <p>${count}套</p>
          </div>
        `)

        // 设置样式
        label.setStyle(labelStyle)

        // 添加单击事件
        label.addEventListener('click', () => {
            // 调用 renderOverlays 方法，获取该区域下的房源数据
            this.renderOverlays(id)

            // 放大地图，以当前点击的覆盖物为中心放大地图
            this.map.centerAndZoom(point, zoom)

            // 解决清除覆盖物时，百度地图API的JS文件自身报错的问题
            setTimeout(() => {
                // 清除当前覆盖物信息
                this.map.clearOverlays()
            }, 0)
        })

        // 添加覆盖物到地图中
        this.map.addOverlay(label)
    }

    // 创建小区覆盖物
    createRect(point, name, count, id) {
        // 创建覆盖物
        const label = new window.BMapGL.Label('', {
            position: point,
            offset: new window.BMapGL.Size(-50, -28)
        })

        // 给 label 对象添加一个唯一标识
        label.id = id

        // 设置房源覆盖物内容
        label.setContent(`
          <div class="rect">
            <span class="housename">${name}</span>
            <span class="housenum}">${count}套</span>
            <i class="arrow}"></i>
          </div>
        `)

        // 设置样式
        label.setStyle(labelStyle)

        // 添加单击事件
        label.addEventListener('click', () => {
            // console.log('小区被点击了')
            this.getHousesList(id)
        })

        // 添加覆盖物到地图中
        this.map.addOverlay(label)
    }


    // 获取小区房源数据
    async getHousesList(id) {

        try {
            //开启loading
            Toast.loading('加载中...', 0, null, false)

            const res = await axios.get(`http://localhost:8080/houses?cityId=${id}`)
            // console.log('小区的房源数据:', res)

            //关闭loading
            Toast.hide()

            this.setState({
                housesList: res.data.body.list,

                // 展示房源列表
                isShowList: true
            })
        }

        catch (e) {
            //关闭loading
            Toast.hide()
        }

    }

    // 封装渲染房屋列表的方法
    renderHousesList() {
        return this.state.housesList.map(item => (
            <div className='house' key={item.houseCode}>
                <div className='imgWrap'>
                    <img
                        className='img'
                        src={`http://localhost:8080${item.houseImg}`}
                        alt=""
                    />
                </div>
                <div className='content'>
                    <h3 className='title'>{item.title}</h3>
                    <div className='desc'>{item.desc}</div>
                    <div>
                        {/* ['近地铁', '随时看房'] */}
                        {item.tags.map((tag, index) => {
                            const tagClass = 'tag' + (index + 1)
                            return (
                                <span
                                    className={['tag', tagClass].join(' ')}
                                    key={tag}
                                >
                                    {tag}
                                </span>
                            )
                        })}
                    </div>
                    <div className='price'>
                        <span className='priceNum'>{item.price}</span> 元/月
                    </div>
                </div>
            </div>
        ))
    }


    render() {
        return (
            <div className='map'>

                <NavHeader>地图找房</NavHeader>

                <div id='container' className='container' />

                {/* 房源列表 */}
                {/* 添加 styles.show 展示房屋列表 */}
                <div
                    className={[
                        'houseList',
                        this.state.isShowList ? 'show' : ''
                    ].join(' ')}
                >
                    <div className='titleWrap'>
                        <h1 className='listTitle'>房屋列表</h1>
                        <Link className='titleMore' to="/home/list">
                            更多房源
                        </Link>
                    </div>

                    <div className='houseItems'>
                        {/* 房屋结构 */}
                        {this.renderHousesList()}
                    </div>
                </div>
            </div>
        )
    }
}
