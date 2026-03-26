import NextAuth from "next-auth";
import Twitch from "next-auth/providers/twitch";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Twitch, Google],
  session: { strategy: "jwt" },
  callbacks: {
    jwt({ token, account }) {
      if (account?.providerAccountId) {
        token.providerAccountId = account.providerAccountId;
      }
      return token;
    },
    session({ session, token }) {
      if (token.providerAccountId) {
        session.user.id = token.providerAccountId as string;
      }
      return session;
    },
  },
});
