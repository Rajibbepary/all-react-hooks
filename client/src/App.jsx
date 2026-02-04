import React, { useState } from 'react'

const App = () => {

  const [color, setColor] = useState('Red')
  const [car, setCar] = useState({
    name:'Ferrari',
    model:'Roma',
    year: '2026',
    color: 'White'
  })

  const OnchangeColor = ()=>{
    setColor('White')
  }


  return (
    <div>
      <h1 className='text-4xl'>My Favorite Color is {color} !</h1>
      <h2>My {car.name} {car.model} {car.color} {car.year}</h2>
      <button className=' py-1 px-2 bg-amber-200' onClick={OnchangeColor} type='button'>Click</button>
    </div>
  )
}

export default App
