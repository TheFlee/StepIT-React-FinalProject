import { useNavigate } from "react-router-dom"

const FeaturedBlogCard = ({ blog }) => {
    const navigate = useNavigate()
    const handleClick = () => {
        navigate(`/blog/${blog._id}`)
    }
    if (!blog) return null

    return (
        <div onClick={handleClick} className="relative w-full h-112.5 rounded-xl overflow-hidden cursor-pointer">
            <img
                src={blog.image}
                alt={blog.title}
                className="absolute inset-0 w-full h-full"
            />

            <div className="absolute inset-0 bg-[#14162466]" />

            <div className="relative z-10 h-full flex flex-col justify-end p-10 text-white max-w-3xl">
                <span className="inline-block mb-4 px-2.5 py-1 work-sans font-medium text-sm bg-[#4B6BFB] rounded-md w-fit capitalize">
                    {blog.category}
                </span>

                <h1 className="text-4xl font-semibold work-sans leading-tight mb-4">
                    {blog.title}
                </h1>

                <div className="text-sm flex gap-5 work-sans">
                    <p className="font-medium">{blog.user?.email}</p>
                    <p className="">{new Date(blog.createdAt).toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    )
}

export default FeaturedBlogCard
