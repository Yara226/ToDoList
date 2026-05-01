import React from 'react'
import './style.css';
import Stack from '@mui/material/Stack';
import Item from '@mui/material/Stack';
import { NavLink } from 'react-router-dom';
import Divider from '@mui/material/Divider';


export default function Header() {

  return (
    <>


    <div >
       <h1 className="sudoElem">My tasks</h1>
       <Divider style={{ backgroundColor: "gray"  ,margin: "10px"}} />

  <Stack
    direction="row"
    spacing={0}
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      direction: "rtl",
    }}
  >
    <NavLink to="/home" style={{ textDecoration: "none" ,fontWeight:"bold"}} >
      {({ isActive }) => (
        <Item
          style={{
            backgroundColor: isActive ? "green" : "lightgray",
            color: isActive ? "white" : "black",
            border: "1px solid black",
            padding: "10px",
          }} 
        >
          الكل
        </Item>
      )}
    </NavLink>

    <NavLink to="/achieved" style={{ textDecoration: "none" ,fontWeight:"bold"}} className="tab-link">
      {({ isActive }) => (
        <Item
          style={{
            backgroundColor: isActive ? "green" : "lightgray",
            color: isActive ? "white" : "black",
            border: "1px solid black",
            padding: "10px",
            
          }}
        >
          منجز
        </Item>
      )}
    </NavLink>

    <NavLink to="/not-achieved" style={{ textDecoration: "none" ,fontWeight:"bold"}} className="tab-link">
      {({ isActive }) => (
        <Item
          style={{
            backgroundColor: isActive ? "green" : "lightgray",
            color: isActive ? "white" : "black",
            border: "1px solid black",
            padding: "10px",
          }}
        >
          غير منجز
        </Item>
      )}
    </NavLink>
  </Stack>
    </div>
 
    </>
  )
}
