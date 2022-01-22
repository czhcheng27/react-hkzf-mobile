import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';

import 'react-virtualized/styles.css'
import 'antd-mobile/dist/antd-mobile.css'
//导入字体图标库的样式文件
import './assets/fonts/iconfont.css'
import './index.css';
//应该将 组件 的导入放在样式导入后面，从而避免样式覆盖的问题
import App from './App';

ReactDOM.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  document.getElementById('root')
);

