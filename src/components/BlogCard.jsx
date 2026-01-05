import { useNavigate } from "react-router-dom"
import { useDarkmode } from "../stores/darkmodeStore"

const BlogCard = ({ blog, onDelete, showDelete = false }) => {
    const navigate = useNavigate()
    const isDarkmodeEnabled = useDarkmode((state) => state.isDarkmodeEnabled)

    const handleClick = () => {
        navigate(`/blog/${blog._id}`)
    }

    const handleDeleteClick = (e) => {
        e.stopPropagation()
        onDelete?.()
    }

    return (
        <div
            onClick={handleClick}
            className={`relative flex flex-col border ${isDarkmodeEnabled ? 'border-[#242535] bg-[#181A2A]' : 'border-[#E8E8EA] bg-white'} h-119 w-98 rounded-xl cursor-pointer transition-colors duration-300`}
        >
            {showDelete && (
                <button
                    onClick={handleDeleteClick}
                    className="absolute cursor-pointer top-5 right-5 p-1 work-sans rounded-md text-sm bg-red-600 hover:bg-red-700 text-white z-10"
                >
                    Delete
                </button>
            )}

            <img
                src={blog.image}
                alt={blog.title}
                className="h-60 w-90 rounded-md m-4"
            />

            <div className={`p-2 mb-4 mx-4 flex flex-col flex-1 ${isDarkmodeEnabled ? 'text-white' : ''}`}>
                <div className="flex flex-col gap-4">
                    <span className="inline-block self-start px-2 py-1 text-[14px] bg-[#4B6BFB0D] text-[#4B6BFB] work-sans font-medium rounded-md capitalize">
                        {blog.category}
                    </span>

                    <h3 className="font-semibold text-[24px] leading-snug mb-3 work-sans line-clamp-2">
                        {blog.title}
                    </h3>
                </div>

                <div className="text-sm flex gap-5 text-gray-500 work-sans mt-auto">
                    <p className="font-medium">{blog.user?.email}</p>
                    <p>{new Date(blog.createdAt).toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    )
}

export default BlogCard
