import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Username & Password",
            credentials: {
                username: { label: "Username", type: "text", placeholder: "Admin" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials || !credentials.username || !credentials.password) {
                    return null;
                }

                const user = {
                    id: "1",
                    username: "admin",
                    password: "adminpassword123",
                    name: "Project Manager",
                };

                if (
                    credentials.username === user.username &&
                    credentials.password === user.password
                ) {
                    return { id: user.id, name: user.name };
                }

                return null;
            }
        })
    ],
    session: {
        strategy: "jwt",
    },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: '/login', // Arahkan pengguna ke halaman login custom Anda
    }
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };