import { Button, TextField } from '@mui/material'
import React from 'react'

const Add = () => {
  return (
    <div>
        <TextField variant='outlined' label="name"/><br /><br />
        <TextField variant='outlined' label="price"/><br /><br />
        <TextField variant='outlined' label="disc"/><br /><br />
        <TextField variant='outlined' label="image"/><br /><br />
        <Button variant='contained'>submit</Button>
    </div>
  )
}

export default Add