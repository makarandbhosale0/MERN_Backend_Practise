import React from 'react'
import { useState } from 'react'
import axios from "axioss"


const Feed = () => {
    const [posts, setposts] = useState([{
        _id:"1",
        image:"image url",
        caption:"image caption"
    
}])

return (
    <section className='feed-section'>
        {
            posts.length >0 ? (
                posts.map((posts) => (
                    <div key={posts._id} className='post-card'>
                        <img src={posts.image} alt={posts.caption} />
                        <p>{posts.caption}</p>


                    </div>
                ))
            ) : (
                <h1>No posts available</h1>
            )
        }
        
    </section>
  )
}

export default Feed