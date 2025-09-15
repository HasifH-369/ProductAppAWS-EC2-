import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import axios from 'axios'
import { useEffect,useState } from 'react';
import { useLocation, useNavigate} from 'react-router-dom'
import axiosInstance from '../../axiosinterceptor';

const Add = () => {
  const [form, setForm] = useState({
    title:"",
    description:"",
    status:"",
    image:""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = (e) => {
    e.preventDefault()
    if(location.state != null){
      axiosInstance.post(`/product/update/${location.state.product._id}`, form)
      .then(() => {
        setForm({
           title:"",
            description:"",
             status:"",
              image:"" })
        navigate('/')
      })
      .catch((err)=> console.log(err))
    }
    else{
      axiosInstance.post("/product/add", form)
      .then(() => {
        setForm({
           title:"",
            description:"",
             status:"",
              image:"" })
        navigate('/')
      })
      .catch((err)=> console.error(err))
    }
  }

  useEffect(() => {
    if(location.state != null){
      setForm({
        title: location.state.product.title,
        description: location.state.product.description,
        status: location.state.product.status,
        image: location.state.product.image
      })
    }
  }, [])

  return (
    <div>
      <Box sx={{ pl: 80, pt:10 }}>
        <h1>Add Product</h1>
        <form onSubmit={handleSubmit}>
          <TextField label="Product Name" name='title' value={form.title} onChange={handleChange} variant="outlined" /><br /><br />
          <TextField label="Product Description" name='description' value={form.description} onChange={handleChange} variant="outlined" /><br /><br />
          <TextField label="Product Status" name='status' value={form.status} onChange={handleChange} variant="outlined" /><br /><br />
          <TextField label="Product URL" name='image' value={form.image} onChange={handleChange} variant="outlined" /><br /><br />
          <Button variant="contained" type='submit'>
            {location.state ? "Update Product" : "Add Product"}
          </Button>
        </form>
      </Box>
    </div>
  )
}

export default Add
