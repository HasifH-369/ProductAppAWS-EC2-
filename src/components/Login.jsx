import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../axiosinterceptor';


const Login = () => {
    const [form,setForm]=useState({
            email:'',
            password:'',
           })
    const navigate = useNavigate()
    function capValue(e){
        e.preventDefault()
        axiosInstance.post('/user/login',form)
        .then((res)=>{
          alert(res.data.message)
          if(res.data.usertoken){
            localStorage.setItem("token",res.data.usertoken)
            navigate('/')
          }
        })
        .catch((err)=>{
            console.error(err)
            alert("Invalid credentials or server error")
            navigate('/')
        })
    }
  return (
    
    
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '35ch' } }}
      noValidate
      autoComplete="off"
    >
        
    <div style={{textAlign:'center',marginTop:200}}>
        <div><h1>Login</h1></div>
        <div><TextField
              required
              id="outlined-required"
              label="Email"
              value={form.email}
              onChange={(e)=>
            {setForm({...form,email:e.target.value})
        }
          }
             
            /></div>
    <div><TextField
              id="outlined-password-input"
              label="Password"
              type="password"
              autoComplete="current-password"
               value={form.password}
              onChange={(e)=>{
                setForm({...form,password:e.target.value})
              }
            
          }
            />

    </div>
    <div>
        <Button variant="contained" onClick={capValue} type='submit'>Login</Button>
    </div>
    </div>
    </Box>
  )
}

export default Login