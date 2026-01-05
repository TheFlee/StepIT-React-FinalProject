import { useState } from 'react'
import api from '../utils/axios'
import { Link } from 'react-router-dom'
import { useDarkmode } from '../stores/darkmodeStore'

const Register = () => {
    const { isDarkmodeEnabled } = useDarkmode()

    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        password: ""
    })

    const handleInputChange = (field, value) => {
        setFormData(prevState => ({
            ...prevState,
            [field]: value
        }))
    }

    const handleRegister = async () => {
        try {
            const { statusText } = await api.post(
                "/auth/register",
                formData,
                {
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            )

            if (statusText === "OK") {
                window.location.href = "/login"
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className='w-full flex flex-col justify-center items-center'>
            <h2 className={`text-[48px] sen font-bold ${isDarkmodeEnabled ? 'text-white' : ''}`}>Register</h2>

            <div className={`max-w-3xl w-full flex flex-col gap-5 py-10 ${isDarkmodeEnabled ? 'text-white' : ''}`}>
                <input
                    value={formData.firstname}
                    placeholder='Enter your first name'
                    className='w-full h-19 border border-zinc-300 p-6'
                    onChange={(e) => handleInputChange("firstname", e.target.value)}
                    type="text"
                />

                <input
                    value={formData.lastname}
                    placeholder='Enter your last name'
                    className='w-full h-19 border border-zinc-300 p-6'
                    onChange={(e) => handleInputChange("lastname", e.target.value)}
                    type="text"
                />

                <input
                    value={formData.email}
                    placeholder='Enter your email'
                    className='w-full h-19 border border-zinc-300 p-6'
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    type="email"
                />

                <input
                    value={formData.password}
                    placeholder='Enter your password'
                    className='w-full h-19 border border-zinc-300 p-6'
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    type="password"
                />

                <p className='text-[#4B6BFB] py-2'><Link to="/login">Already have an account?</Link></p>

                <button
                    onClick={handleRegister}
                    className='bg-[#FFD050] text-[#232536] h-25 font-bold border border-[#6D6E7680] text-2xl cursor-pointer'
                >
                    Register
                </button>
            </div>
        </div>
    )
}

export default Register
