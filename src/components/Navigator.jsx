import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import Login from '../pages/Login'
import NotFound from '../pages/NotFound'
import Register from '../pages/Register'
import BlogDetails from '../pages/BlogDetails'
import MyBlogs from '../pages/MyBlogs'
import CreateBlog from '../pages/CreateBlog'

const Navigator = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/blog/:id" element={<BlogDetails />} />
            <Route path="/my-blogs" element={<MyBlogs />} />
            <Route path="/create-blog" element={<CreateBlog />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
    )
}

export default Navigator