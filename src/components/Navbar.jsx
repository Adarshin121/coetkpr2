import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <AppBar color='success'>
            <Toolbar>
                <h4>product app</h4>&nbsp;&nbsp;
                <Link to="/">
                <Button variant='contained' >view</Button>
                </Link> &nbsp;&nbsp;

                <Link to="/add">
                <Button variant='contained'>add</Button>
                </Link>&nbsp;&nbsp;
                
            </Toolbar>
        </AppBar>
        <br /><br />
    </div>
  )
}

export default Navbar