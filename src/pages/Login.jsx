import { useState } from 'react'
import { useTokens } from '../stores/tokenStore'
import api from '../utils/axios'
import { Link } from 'react-router-dom'
import { useDarkmode } from '../stores/darkmodeStore'

const Login = () => {
    const { setAccessToken, setRefreshToken } = useTokens()
    const [formData, setFormData] = useState({ email: "", password: "" })
    const { isDarkmodeEnabled } = useDarkmode()

    const handleInputChange = (title, value) => {
        setFormData(prevState => ({
            ...prevState,
            [title]: value
        }))
    }

    const handleLogin = async () => {
        try {
            const { data, statusText } = await api.post("/auth/login", formData, {
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (statusText === "OK") {
                setAccessToken(data.accessToken)
                setRefreshToken(data.refreshToken)
                window.location.href = "/"
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className='w-full flex flex-col justify-center items-center'>
            <h2 className={`text-[48px] sen font-bold ${isDarkmodeEnabled ? 'text-white' : 'text-red'}`}>Login</h2>
            <div className={`max-w-3xl w-full flex flex-col gap-5 py-25 ${isDarkmodeEnabled ? 'text-white' : ''}`}>
                <input value={formData.email} placeholder='Enter your email' className='w-full h-19 border border-zinc-300 p-6' onChange={(e) => {
                    handleInputChange("email", e.target.value)
                }} type="email" />

                <input value={formData.password} placeholder='Enter your password' className='w-full h-19 border border-zinc-300 p-6' onChange={(e) => {
                    handleInputChange("password", e.target.value)
                }} type="password" />

                <p className='text-[#4B6BFB] py-2'><Link to="/register">Don’t have an account?</Link></p>

                <button onClick={handleLogin} className='bg-[#FFD050] text-[#232536] h-25 cursor-pointer font-bold border border-[#6D6E7680] text-2xl'>Login</button>
            </div>
        </div>
    )
}

export default Login