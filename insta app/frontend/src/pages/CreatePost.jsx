import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CreatePost = () => {
    const navigate = useNavigate()

    const handleSubmit = async(e) => {
        e.preventDefault();  //to prevent defult reload of page

        const formData = new FormData(e.target)

        axios.post("http://localhost:3000/create-post", formData)
        .then((res)=> {
            alert("post created successfully")
            console.log(res)
            navigate("/feed")
        })
        .catch((err)=> {
            console.log(err);
            alert("error creating post")

            
        })

}

  return (
    <section className='create-post-section'>
        <h1>CREATE POST</h1>
        <form onSubmit={handleSubmit}>
            <input type="file" name="image" accept="image/*" />
            <input type="text" name="caption" required />
            <button type="submit" name="submit"></button>
        </form>
    </section>
  )
}

export default CreatePost