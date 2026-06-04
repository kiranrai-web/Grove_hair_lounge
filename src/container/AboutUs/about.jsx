import React from 'react';
import './about.css';
import {images} from '../../constants'

const about = () => {
  return (
    <div className='section__padding flex__center app__aboutus app__bg' id='about'>
      <div className="app__aboutus-overlay flex__center">
        <img src={images.g} alt="g" />
      </div>

      <div className="app__aboutus-content flex__center">
        <div className="app__aboutus-content_about">
          <h1 className="headtext__cormorant">About Us</h1>
          <img src={images.scissoricon} alt="scissoricon" className='scissorIcon__img' />
          <p className="p__opensans">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis pharetra adipiscing ultrices vulputate posuere tristique. In sed odio nec aliquet eu proin mauris et.</p>
          <button type='button' className='custom__button'>Know more</button>
        </div>
        <div className="app__aboutus-content_scissor flex__center">
          <img src={images.scissor} alt="scissor" />
        </div>
        <div className='app__aboutus-content_history'>
          <h1 className='headtext__cormorant'>Our history</h1>
          <img src={images.scissoricon} alt="about_scissor" className='scissorIcon__img' />
          <p className='p__opensans'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis pharetra adipiscing ultrices vulputate posuere tristique. In sed odio nec aliquet eu proin mauris et.</p>
          <button type='button' className='custom__button'>Know more</button>
        </div>
      </div>
    </div>
  )
}

export default about
