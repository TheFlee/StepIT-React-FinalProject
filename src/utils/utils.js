import axios from "axios"
import { useTokens } from "../stores/tokenStore"

export const refreshTokens = async () => {
    const refreshToken = useTokens.getState().refreshToken

    if (!refreshToken) {
        console.error("No refresh token available")
        throw new Error("No refresh token")
    }

    try {
        const { data } = await axios.post(
            "https://ilkinibadov.com/api/b/auth/refresh",
            { refreshToken }
        )

        useTokens.getState().setAccessToken(data.accessToken)
        if (data.refreshToken) {
            useTokens.getState().setRefreshToken(data.refreshToken)
        }

        return data.accessToken
    } catch (error) {
        console.error("Failed to refresh token:", error)
        useTokens.getState().clearTokens()
        throw error
    }
}
