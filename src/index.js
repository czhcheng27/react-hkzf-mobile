import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import 'react-virtualized/styles.css'
import 'antd-mobile/dist/antd-mobile.css'
//导入字体图标库的样式文件
import './assets/fonts/iconfont.css'
import './index.css';

ReactDOM.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  document.getElementById('root')
);

