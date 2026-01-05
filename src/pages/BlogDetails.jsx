import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { useDarkmode } from "../stores/darkmodeStore"

const BlogDetails = () => {
    const { id } = useParams()
    const [blog, setBlog] = useState(null)
    const [loading, setLoading] = useState(true)
    const { isDarkmodeEnabled } = useDarkmode()
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true)
                const response = await fetch(`https://ilkinibadov.com/api/b/blogs/blog/${id}`)
                if (!response.ok) throw new Error("Failed to fetch blog")
                const data = await response.json()
                setBlog(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        };

        fetchBlog()
    }, [id])

    if (loading) return <p className="text-center m-20 text-gray-500">Loading blog...</p>
    if (error) return <p className="text-center m-20 text-red-500">Error: {error}</p>
    if (!blog) return <p className="text-center m-20 text-gray-500">Blog not found</p>

    return (
        <div className="w-200 mx-auto px-6 py-10">
            <span className="inline-block px-3 py-1.5 text-sm bg-[#4B6BFB] work-sans text-white font-medium rounded-md mb-4 capitalize">
                {blog.category}
            </span>

            <h1 className={`text-4xl ${isDarkmodeEnabled ? 'text-white' : ''} font-semibold mb-4 leading-tight work-sans`}>
                {blog.title}
            </h1>

            <div className="text-gray-500 text-sm mb-6 flex gap-6 work-sans">
                <p className="font-medium">{blog.user?.email}</p>
                <p>{new Date(blog.createdAt).toLocaleDateString()}</p>
            </div>

            {blog.image && (
                <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-200 h-115.25 rounded-lg mb-8"
                />
            )}

            <div className={`max-w-none whitespace-pre-line work-sans ${isDarkmodeEnabled ? 'text-[#BABABF]' : ''}`}>
                {blog.description}
            </div>
        </div>
    )
}

export default BlogDetails
