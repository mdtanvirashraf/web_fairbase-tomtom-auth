import React from 'react';
import Home from '../Component/Home';
import { Outlet } from 'react-router';
import Header from '../Component/Header';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;