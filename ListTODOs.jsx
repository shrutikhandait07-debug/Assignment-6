import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ListTODOs = () => {
    const [todo,setTODO] = useState([])

     async function fetchData(){

        
        const res = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10')
        console.log(res.data)
        setTODO(res.data)
    }

    

    useEffect(()=>{fetchData()

    },[])



  return (
    <>
    <div>ListTODOS</div>
    <ul>
    {
        todo.map((td,i)=>(
            <li key={i}
                className={`${td. completed ? 'text-success' : 'text-danger'}`}
            >{td.title}</li>
        ))
        
    }
    </ul>
    </>
  )
}

export default ListTODOs
