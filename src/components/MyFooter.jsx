import UnionLogo from "../assets/Union.svg"
import UnionLogoDark from "../assets/Union (Dark).svg"
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from "../utils/axios"
import { useDarkmode } from "../stores/darkmodeStore"

const MyFooter = () => {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(false)
    const { isDarkmodeEnabled } = useDarkmode()
    const navigate = useNavigate()
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true)
                const { data } = await api.get(
                    "/blogs/categories"
                )
                setCategories(data.categories ?? data)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        fetchCategories()
    }, [])

    return (
        <div className={`border h-auto ${isDarkmodeEnabled ? 'bg-[#141624] border-[#242535]' : 'bg-[#F6F6F7] border-[#E8E8EA]'} transition-colors duration-300`}>
            <div className='max-w-304 mx-auto'>
                <div className='flex justify-between pt-16 pb-16'>
                    <div className="flex flex-col">
                        <h3 className={`${isDarkmodeEnabled ? 'text-white' : ''} work-sans font-semibold`}>About</h3>
                        <p className={`${isDarkmodeEnabled ? 'text-[#97989F]' : 'text-[#696A75]'} pt-3 pb-6 w-75 work-sans`}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam</p>
                        <a href="mailto:info@jstemplate.net" className={`${isDarkmodeEnabled ? 'text-white' : ''} work-sans font-medium`}>Email : <span className={`${isDarkmodeEnabled ? 'text-[#BABABF]' : 'text-[#3B3C4A]'} work-sans font-normal`}>info@jstemplate.net</span></a>
                        <a href="tel:+880123456789" className={`${isDarkmodeEnabled ? 'text-white' : ''} work-sans font-medium`}>Phone : <span className={`${isDarkmodeEnabled ? 'text-[#BABABF]' : 'text-[#3B3C4A]'} work-sans font-normal`}>880 123 456 789</span></a>
                    </div>
                    <div className='flex flex-row gap-20'>
                        <div className='flex flex-col gap-2'>
                            <h3 className={`${isDarkmodeEnabled ? 'text-white' : ''} work-sans font-medium pb-4`}>Quick Link</h3>
                            <Link to="/">
                                <p className={`${isDarkmodeEnabled ? 'text-[#BABABF]' : 'text-[#3B3C4A]'} work-sans hover:underline`}>Home</p>
                            </Link>
                            <Link to="/create-blog">
                                <p className={`${isDarkmodeEnabled ? 'text-[#BABABF]' : 'text-[#3B3C4A]'} work-sans hover:underline`}>Write a Blog</p>
                            </Link>
                            <Link to="/my-blogs">
                                <p className={`${isDarkmodeEnabled ? 'text-[#BABABF]' : 'text-[#3B3C4A]'} work-sans hover:underline`}>My Blogs</p>
                            </Link>
                        </div>
                        <div>
                            <h3 className={`work-sans font-medium pb-6 ${isDarkmodeEnabled ? 'text-white' : '' }`}>Category</h3>
                            <ul className='flex flex-col gap-3'>
                                {categories.map((category) => (
                                    <li
                                        key={category._id || category}
                                        className={`${isDarkmodeEnabled ? 'text-[#BABABF]' : 'text-[#3B3C4A]'} cursor-pointer hover:underline capitalize work-sans`}
                                        onClick={() => navigate(`/?category=${category.name || category}`)}
                                    >
                                        {category.name || category}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`border-t-2 ${isDarkmodeEnabled ? 'border-[#242535] text-[#BABABF]' : 'border-[#DCDDDF] text-#141624'}  py-8 flex flex-row justify-between items-center`}>
                    <div className="flex items-center gap-2">
                        <img src={isDarkmodeEnabled ? UnionLogoDark : UnionLogo} alt="Logo" className="h-12 w-12" />
                        <div>
                            <h1 className="text-[20px]">
                                Meta<span className="font-bold">Blog</span>
                            </h1>
                            <p>© JS Template 2023. All Rights Reserved.</p>
                        </div>
                    </div>
                    <div className={`${isDarkmodeEnabled ? 'text-[#BABABF]' : 'text-[#3B3C4A]'}`}>
                        <a href="" className="work-sans px-4">Terms of Use</a>
                        <a href="" className={`work-sans px-4 border-l-2 ${isDarkmodeEnabled ? 'border-[#242535]' : 'border-[#E8E8EA]'}`}>Privacy Policy</a>
                        <a href="" className={`work-sans px-4 border-l-2 ${isDarkmodeEnabled ? 'border-[#242535]' : 'border-[#E8E8EA]'}`}>Cookie Policy</a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MyFooter