import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { createGuest, getGuest } from "./actions";

export const authOptions = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    authorized({ auth }) {
      return !!auth?.user;
    },
    async signIn({ user }) {
      try {
        const existUser = await getGuest(user.email);
        console.log(existUser);
        if (!existUser) {
          const res = await createGuest({
            name: user.name,
            email: user.email,
            blogs: [],
          });
          console.log(res);
        }
        return true;
      } catch (e) {
        console.error("Sign-in error:", e);
        return false;
      }
    },
  },
  pages: {
    signIn: "/login",
  },
});

export const {
  auth,
  handlers: { GET, POST },
  signIn,
  signOut,
} = authOptions;
