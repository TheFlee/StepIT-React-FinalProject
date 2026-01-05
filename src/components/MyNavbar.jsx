import UnionLogo from "../assets/Union.svg"
import UnionLogoDark from "../assets/Union (Dark).svg"
import Sunny from "../assets/sunny.svg"
import Search from "../assets/search.svg"
import { Link } from "react-router-dom"
import { useTokens } from "../stores/tokenStore"
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { searchBlogs } from "../utils/blogs"
import { useDarkmode } from "../stores/darkmodeStore"
import BlogCard from "../components/BlogCard"


const MyNavbar = () => {
  const accessToken = useTokens(state => state.accessToken)
  const isLoggedIn = Boolean(accessToken)

  const [search, setSearch] = useState("")
  const [results, setResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)

  const debounceRef = useRef(null)
  const navigate = useNavigate()

  const { isDarkmodeEnabled, toggleDarkmode } = useDarkmode()

  const handleSearch = (e) => {
    e.preventDefault()
    console.log("Searching for:", search)
  }

  useEffect(() => {
    if (search.trim().length < 3) {
      setResults([])
      setShowDropdown(false)
      return
    }

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(async () => {
      try {
        setIsSearching(true)
        const { data } = await searchBlogs(search)
        setResults(data.blogs ?? data)
        setShowDropdown(true)
      } catch (error) {
        console.error("Search failed:", error)
      } finally {
        setIsSearching(false)
      }
    }, 400)
  }, [search])


  return (
    <div className="max-w-304 mx-auto relative transition-colors duration-300">
      <div className="flex justify-between items-center h-25">
        <Link to={"/"}>
          <div className="flex items-center gap-2 cursor-pointer">
            <img src={isDarkmodeEnabled ? UnionLogoDark : UnionLogo} alt="Logo" className="h-8 w-8 transition-colors duration-300" />
            <h1 className={`text-[24px] ${isDarkmodeEnabled ? "text-white" : ""} transition-colors duration-300`}>
              Meta<span className=" font-bold">Blog</span>
            </h1>
          </div>
        </Link>

        <div className={`flex gap-10 ${isDarkmodeEnabled ? "text-white" : "text-[#3B3C4A]"} transition-colors duration-300 work-sans`}>
          <Link to="/">
            <p>Home</p>
          </Link>
          <Link to="/create-blog">
            <p>Write a Blog</p>
          </Link>
          <Link to="/my-blogs">
            <p>My Blogs</p>
          </Link>
        </div>

        <div className="flex items-center gap-9">
          <div className="flex items-center">
            <form onSubmit={handleSearch} className={`flex rounded-sm ${isDarkmodeEnabled ? "bg-[#242535]" : "bg-[#F4F4F5]"} transition-colors duration-300 px-1`}>
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-30 p-1.5 outline-none text-[#606063] font" />
              <button type="submit" className="p-1 cursor-pointer">
                <img src={Search} />
              </button>
            </form>
            {showDropdown && (
              <div className={`absolute top-20 left-1/2 transform -translate-x-1/2 w-310 max-h-[80vh] ${isDarkmodeEnabled ? 'bg-[#181A2A] border-[#242535]' : 'bg-white border-gray-200'} border transition-colors duration-300 shadow-xl z-50 overflow-y-auto rounded-lg`}>
                {isSearching && (
                  <p className="text-gray-500 text-center">Searching...</p>
                )}

                {!isSearching && results.length === 0 && (
                  <p className="text-gray-500 text-center">No results found</p>
                )}

                <div className="grid grid-cols-3 gap-5 overflow-y-auto ">
                  {results.map(blog => (
                    <div
                      key={blog._id}
                      onClick={() => {
                        navigate(`/blog/${blog._id}`)
                        setShowDropdown(false)
                        setSearch("")
                      }}
                    >
                      <BlogCard blog={blog} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>


          <div
            onClick={toggleDarkmode}
            className={`w-12 h-7 ${isDarkmodeEnabled ? "bg-[#4B6BFB]" : "bg-[#E8E8EA]"} rounded-2xl flex items-center p-0.5 cursor-pointer transition-colors duration-300`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full flex items-center justify-center transition-transform duration-300 ${isDarkmodeEnabled ? "translate-x-5" : "translate-x-0"
                }`}
            >
              <img
                src={Sunny}
                alt="Sunny"
                className="select-none pointer-events-none"
                draggable="false"
              />
            </div>
          </div>
          {!isLoggedIn && (
            <Link to={"/login"}>
              <button className={`${isDarkmodeEnabled ? "bg-[#4B6BFB]" : "bg-[#141624] "} text-white work-sans text-[14px] w-17 h-9 rounded-md cursor-pointer`}>
                Sign In
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyNavbar
