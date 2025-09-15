import jwt from "jsonwebtoken"

export const getToken = async (userId) => {
    try {
        const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
            expiresIn: "1d"
        });
        return token
    } catch (err) {
        throw new Error("Error in generating token")
    }
}