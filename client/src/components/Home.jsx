import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
    <div className='row d-flex justify-content-center vh-100 align-items-center'>
        <div className='col-md-6 bg-secondary p-4 text-light'>
            <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi doloribus quam error quidem asperiores voluptatum 
                fugiat sunt vero consectetur qui cum et, laboriosam aliquid eaque? Minus libero facere cumque suscipit, non earum
                beatae assumenda praesentium iste debitis vitae saepe voluptates nisi illo. Id pariatur ipsum dolores! Dolorem
                tenetur cupiditate tempora quisquam in ipsa unde? Iure et reprehenderit sit molestiae accusamus eos dignissimos. 
            </p>
            <Link className='btn btn-sm btn-dark'>Next</Link>
        </div>
    </div>
    </>
  )
}

export default Home