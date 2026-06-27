import { useState } from 'react'
import './App.css'
import ListTODOs from './components/ListTODOs'
import 'bootstrap/dist/css/bootstrap.min.css';
import Receipes from './components/Receipes';


function App() {

  return (
    <>
    <Receipes />
       <ListTODOs /> 
    </>
  )
}

export default App
