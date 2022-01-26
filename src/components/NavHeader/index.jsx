import React, { Component } from 'react';
import { NavBar, Icon, Toast } from 'antd-mobile'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types';

import './index.css'



class NavHeader extends Component {

    static propTypes = {
        children: PropTypes.string.isRequired,
        onLeftClick: PropTypes.func
    }

    render() {

        const { onLeftClick, children } = this.props
        const defaultHandler = () => {
            this.props.history.go(-1)
            Toast.hide()
        }

        return (
            <NavBar
                // style={{ backgroundColor: 'rgb(235 235 235)' }}
                className='navbar'
                mode="light"
                icon={<Icon type="left" style={{ color: '#333' }} />}
                onLeftClick={onLeftClick || defaultHandler}
            >
                {children}
            </NavBar>
        )
    }
}

export default withRouter(NavHeader)