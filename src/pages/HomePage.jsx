import { useEffect, useState } from 'react'
import FeaturedBlogCard from '../components/FeaturedBlogCard'
import BlogCard from '../components/BlogCard'
import { useSearchParams } from 'react-router-dom'
import api from '../utils/axios'

const HomePage = () => {
    const [blogs, setBlogs] = useState([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [loading, setLoading] = useState(false)

    const [searchParams] = useSearchParams()
    const category = searchParams.get('category') || ''

    useEffect(() => {
        setPage(1)
        setBlogs([])
        fetchBlogs(1, category)
    }, [category])

    useEffect(() => {
        if (page > 1) {
            fetchBlogs(page, category)
        }
    }, [page])

    const fetchBlogs = async (pageNumber, categoryFilter = '') => {
        try {
            setLoading(true)
            const { data } = await api.get('/blogs', {
                params: {
                    page: pageNumber,
                    category: categoryFilter,
                }
            })

            setTotalPages(data.totalPages)

            setBlogs(prev =>
                pageNumber === 1
                    ? data.blogs
                    : [...prev, ...data.blogs]
            )
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const showFeatured = !category
    const featuredBlog = showFeatured ? blogs[0] : null
    const gridBlogs = showFeatured ? blogs.slice(1) : blogs

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            {featuredBlog && (
                <div className="mb-14">
                    <FeaturedBlogCard blog={featuredBlog} />
                </div>
            )}

            <div className="grid grid-cols-3 gap-8">
                {gridBlogs.map(blog => (
                    <BlogCard key={blog._id} blog={blog} />
                ))}
            </div>

            {page < totalPages && (
                <div className="flex justify-center mt-11 mb-8">
                    <button
                        onClick={() => setPage(prev => prev + 1)}
                        disabled={loading}
                        className="px-4 py-2 border border-[#696A754D] text-[#696A75] cursor-pointer rounded-md font-medium"
                    >
                        {loading ? 'Loading...' : 'Load More'}
                    </button>
                </div>
            )}
        </div>
    )
}

export default HomePage
