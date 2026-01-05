import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useTokens } from "../stores/tokenStore"
import api from "../utils/axios"
import { useDarkmode } from "../stores/darkmodeStore"

const CreateBlog = () => {
    const accessToken = useTokens(state => state.accessToken)
    const isDarkmodeEnabled = useDarkmode(state => state.isDarkmodeEnabled)
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        image: "",
        description: ""
    })

    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(false)

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    useEffect(() => {
        api.get("/blogs/categories")
            .then(res => setCategories(res.data))
            .catch(err => console.error(err))
    }, [])

    const handleSubmit = async () => {
        if (!formData.title.trim() || !formData.category || !formData.description.trim()) {
            alert("Please fill in the title, select a category, and write a description!")
            return
        }

        try {
            setLoading(true)
            await api.post("/blogs", formData)
            navigate("/my-blogs")
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    if (!accessToken) {
        return (
            <p className="text-center py-20 text-gray-500 h-108">
                Please log in to write a blog.
            </p>
        )
    }

    const isSubmitDisabled =
        loading ||
        !formData.title.trim() ||
        !formData.category ||
        !formData.description.trim()

    return (
        <div className="w-full flex flex-col justify-center items-center">
            <h2 className={`text-[48px] sen font-bold ${isDarkmodeEnabled ? 'text-white' : ''}`}>Write a new blog</h2>

            <div className={`max-w-3xl w-full flex flex-col gap-5 py-15 ${isDarkmodeEnabled ? 'text-white' : ''}`}>
                <input
                    value={formData.title}
                    placeholder="Add title for blog"
                    className="w-full h-19 border border-zinc-300 p-6"
                    onChange={(e) => handleChange("title", e.target.value)}
                />

                <select
                    required
                    value={formData.category}
                    className={`w-full h-19 border border-zinc-300 px-6 ${isDarkmodeEnabled ? 'bg-[#181A2A]' : ''} transition-colors duration-300`}
                    onChange={(e) => handleChange("category", e.target.value)}
                >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </option>
                    ))}
                </select>

                <input
                    value={formData.image}
                    placeholder="Add thumbnail image"
                    className="w-full h-19 border border-zinc-300 p-6"
                    onChange={(e) => handleChange("image", e.target.value)}
                />

                <textarea
                    value={formData.description}
                    placeholder="Add blog body"
                    className="w-full h-64 border border-zinc-300 p-6 resize-none"
                    onChange={(e) => handleChange("description", e.target.value)}
                />

                <button
                    onClick={handleSubmit}
                    disabled={isSubmitDisabled}
                    className="bg-[#FFD050] text-[#232536] h-25 font-bold border border-[#6D6E7680] text-2xl disabled:opacity-60"
                >
                    {loading ? "Publishing..." : "Submit"}
                </button>
            </div>
        </div>
    )
}

export default CreateBlog
