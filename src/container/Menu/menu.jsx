import React from 'react'
import './menu.css'
import {images, data} from '../../constants'
import { SubHeading, MenuItem } from '../../components'

const menu = () => {
  return (
    <div className='app__specialMenu flex__center section__padding' id='menu'>
      <div className="app__specialMenu-title">
        <SubHeading title="Crafting Your Perfect Look"/>
        <h1 className='headtext__cormorant'>Today's Special</h1>
      </div>
      <div className="app__specialMenu-menu">
        <div className="app__specialMenu-menu_services flex__center">
          <p className='app__specialMenu-menu_heading'>Servies</p>
          <div className="app__specialMenu-menu_items">
            {
              data.services.map((service,index)=>(
                <MenuItem key={service.title + index} title={service.title} price={service.price} tags={service.tags}/>
              ))
            }
          </div>
        </div>

        <div className='app__specialMenu-menu_img'>
          <img src={images.menu} alt="menu_img" />
        </div>


        <div className="app__specialMenu-menu_products flex__center">
            <p className='app__specialMenu-menu_heading'>Products</p>
            <div className="app__specialMenu-menu_items">
              {data.products.map((product,index)=>(
                <MenuItem key={product.title + index} title={product.title} price={product.price} tags={product.tags}/>
              ))}
            </div>
        </div>
      </div>
      <div style={{marginTop:'15px'}}>
        <button type='button' className='custom__button'>View More</button>
    </div>
    </div>
  )
}

export default menu
