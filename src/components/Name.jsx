import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'

const Name = () => {
    var[name,setName]=useState()

    const inpt1=()=>{
        setName("react")
    }

    const inpt2=()=>{
        setName("python")
    }

    const inpt3=()=>{
        setName("java")
    }
    
//    useEffect(()=>{},[])  
    useEffect(()=>{
        inpt2()
    },[])

    
  return (
    <div>
        <br /><br /><br />
        <h2>welcome {name} </h2>
        <Button variant='contained' onClick={inpt1}>react </Button>
        <Button variant='contained'onClick={inpt2}>ptyhon </Button>
        <Button variant='contained'onClick={inpt3}>java </Button>
    </div>
  )
}

export default Name