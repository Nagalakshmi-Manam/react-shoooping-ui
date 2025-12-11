import React from 'react'

const WomanCollection = (props) => {
    const{title,image1,image2,image3}=props.ladiesFashion
  return (
     <div classname="collectionSection">
      <h2>{title}</h2>
      <div className="bannerBox">
      <img src="assets/LadiesBanner.jpg" alt="banner"/>
          </div>
    

      <div classname="menImages">
      <img src={image1} alt={title}/>
       <img src={image2} alt={title}/>
        <img src={image3} alt={title}/>
         
        </div>
    </div>
  )
}

export default WomanCollection
