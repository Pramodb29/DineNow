import React from 'react'
import './Home.css'
import { useState } from 'react'
import Header from '../../Components/Header/Header'
import Exploremenu from '../../Components/ExploreMenu/Exploremenu'
import Showfood from '../../Components/FoodShow/Showfood'
import Appdownload from '../../Components/AppDownload/Appdownload'
import Feddback from '../../Components/TestimialSection/Feddback'


const Home = () => {

const[category, setCategory]=useState("All");

  return (
    <div>
      <Header/>
      <Exploremenu category={category} setCategory={setCategory}/>
    <Showfood category={category}/>
    <Appdownload/>
    <Feddback/>
    </div>
  )
}

export default Home
