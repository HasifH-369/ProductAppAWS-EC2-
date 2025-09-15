import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { Link,useNavigate } from 'react-router-dom';
import axiosInstance from '../../axiosinterceptor';

const Product = () => {
    //  const rows=[{
    //     producttitle:"Pennywise ActionFigure",
    //     description:"Original Action Figure of Pennywise",
    //     status:"Available",
    //     imageURL:"pennywise.jpg"
    //  },
    // {
    //     producttitle:"Chucky Actionfigure",
    //     description:"Actionfigure",
    //     status:"Available",
    //     imageURL:"chucky.jpg"
    //  },{
    //     producttitle:"GhostFace Actionfigure",
    //     description:"Actionfigure",
    //     status:"Available",
    //     imageURL:"ghostface.jpg"
    //  }]
    const[products,setProducts]=useState([])
    useEffect(()=>{
         axios.get('/api/product')
         .then((res)=>{
            setProducts(res.data)
         })
         .catch((err)=>{
            console.error(err)
         })
    },[])

    const deleteproduct = (id) =>{
      axiosInstance.delete(`/product/delete/${id}`)
      .then((res)=>{
        window.location.reload()
      })
      .catch((err)=>{
        console.error(err)
      })
    }
    
    let token=localStorage.getItem('token')
    const navigate= useNavigate()
    const updateProduct=(product)=>{
      navigate('/add',{state:{product}})
    }
  return (
<div style={{display:'flex',flexWrap:'wrap',gap:'1rem',pt:10,pl:10}}>
 {products.map((product)=>(
                
            
      <Card sx={{ maxWidth: 345 }} key={product._id}>
      <CardMedia
        sx={{ height: 300 }}
        image={product.image}
        title={product.title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {product.description}
        </Typography>
      </CardContent>
      <CardActions>
           <Link to={`/learnmore/${product._id}`}><Button>Learnmore</Button></Link>
        {token &&(
          <>
           <Button size="small" onClick={()=>{updateProduct(product)}}>Update</Button>
           <Button size="small" onClick={()=>{deleteproduct(product._id)}}>Delete</Button>
          </>
        )}
      </CardActions>
    </Card>))}
</div>            
    
    )
}



export default Product
