import React from 'react';
import Header from './Header';
import About from './About';

const MainLayout = () => {
    return (
        <div className='overflow-hidden'>
           <Header/>
           <About/>
        </div>
    );
};

export default MainLayout;