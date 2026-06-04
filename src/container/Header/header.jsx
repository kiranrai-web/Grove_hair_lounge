import React from 'react'
import './header.css'
import {images} from '../../constants'
import {SubHeading} from '../../components'

const header = () => {
  return (
    <div className='app__header app__wrapper section__padding' id='home'>
      <div className='app__wrapper_info'>
        <SubHeading title='Follow the Cutting Edge'/>
        <h1 className="app__header-h1">The Key to Perfect Hair</h1>
        <p className='p__opensans' style={{margin:'2rem 0'}}>Sit tellus lobortis sed senectus vivamus molestie. Condimentum volutpat morbi facilisis quam scelerisque sapien. Et, penatibus aliquam amet tellus </p>
        <a href="#menu" className='custom__button'>Explore Packages</a>
      </div>
      <div className='app__wrapper_img'>
        <img src={images.welcome} alt="header img" />
      </div>
    </div>
  )
}

export default header
