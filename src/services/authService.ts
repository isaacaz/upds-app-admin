import { signInWithEmailAndPassword } from "firebase/auth";
import { FirebaseAuth } from "../firebase";

export const login = async (data) => {
    const { email, password } = data

    try {
        const response = await signInWithEmailAndPassword(FirebaseAuth, email, password);

        const { uid } = response.user

        return {
            status: true,
            user: {
                id: uid,
                email
            }
        }
    } catch (error) {
        throw new Error(error.code)
    }
}

export const logout = async () => {
    try {
        return await FirebaseAuth.signOut()
    } catch (error) {
        throw new Error(error.code)
    }
}