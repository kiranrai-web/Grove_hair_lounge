import React from "react";
import {images} from '../../constants';

const subHeading = ({title}) => (
      <div style={{ marginBottom: "1rem" }}>
        <p className="p__cormorant">{title}</p>
        <img src={images.scissoricon}   className="scissorIcon__img" alt="scissor img" />
      </div>
  )

export default subHeading;
