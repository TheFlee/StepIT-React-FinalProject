import { useEffect, useState } from "react"
import { useTokens } from "../stores/tokenStore"
import BlogCard from "../components/BlogCard"
import api from "../utils/axios"
import { useDarkmode } from "../stores/darkmodeStore"

const MyBlogs = () => {
    const accessToken = useTokens(state => state.accessToken)
    const isDarkmodeEnabled = useDarkmode(state => state.isDarkmodeEnabled)
    const [blogs, setBlogs] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (!accessToken) return

        const fetchMyBlogs = async () => {
            try {
                setLoading(true)

                const { data } = await api.get(
                    "/blogs/user/me",
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`
                        }
                    }
                )

                setBlogs(data.blogs ?? data)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        fetchMyBlogs()
    }, [accessToken])

    if (!accessToken) {
        return (
            <p className="text-center py-20 text-gray-500">
                Please log in to see your blogs.
            </p>
        )
    }

    if (loading) {
        return <p className="text-center py-20 text-gray-500">Loading...</p>
    }

    if (!blogs.length) {
        return (
            <p className="text-center py-20 text-gray-500">
                You haven’t written any blogs yet.
            </p>
        )
    }

    const handleDelete = async (blogId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        )

        if (!confirmDelete) return

        try {
            await api.delete(`/blogs/${blogId}`)

            setBlogs(prev => prev.filter(blog => blog._id !== blogId))
        } catch (error) {
            console.error("Failed to delete blog:", error)
            alert("Failed to delete blog. Please try again.")
        }
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <h1 className={`text-3xl font-bold mb-10 ${isDarkmodeEnabled ? 'text-white' : ''}`}>My Blogs</h1>

            <div className="grid grid-cols-3 gap-8">
                {blogs.map(blog => (
                    <BlogCard
                        key={blog._id}
                        blog={blog}
                        onDelete={() => handleDelete(blog._id)}
                        showDelete
                    />
                ))}
            </div>
        </div>
    )
}

export default MyBlogs
