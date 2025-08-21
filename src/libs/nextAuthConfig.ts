import { cookies } from 'next/headers';
import { NextAuthOptions, User } from 'next-auth';
// eslint-disable-next-line
import CredentialsProvider from 'next-auth/providers/credentials';
import ApiServerSide from './apiServerSide';

// https://github.com/vercel/next.js/discussions/50511
const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        emailOrUsername: { label: '', type: 'text' },
        password: { label: '', type: 'password' },
      },

      async authorize(credentials): Promise<User | null> {
        if (!credentials) {
          return null;
        }

        const emailOrUsername = credentials?.emailOrUsername;
        const password = credentials?.password;

        const res = await ApiServerSide.Login('system/login', {
          emailOrUsername: emailOrUsername,
          password,
        });

        const cookieStore = cookies();
        cookieStore.set('next-auth.api-token', res.data?.token);

        if (res.data?.error) {
          throw new Error(res.data.type);
        }

        return {
          id: '31231233',
          email: 'admin@gmail.com',
          name: 'hai hoang',
        };
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/login',
  },
};

export default authOptions;
