import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import Company from '@/lib/database/models/company.model';
import { connectToDatabase } from '@/lib/database';

const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                const { db } = await connectToDatabase();
                console.log('Database connected', db?.databaseName);

                if (!credentials?.email || !credentials.password) {
                    console.log('No credentials provided');
                    return null;
                }

                // query all companies
                const companies = await Company.find();
                console.log('All companies:', companies);

                const company = await Company.findOne({ email: credentials.email });
                console.log('Company found:', company);

                if (company) {
                    const isPasswordValid = bcrypt.compareSync(credentials.password, company.passwordHash);
                    console.log('Password comparison result:', isPasswordValid);

                    if (isPasswordValid) {
                        console.log('Password match');
                        return {
                            id: company._id.toString(),
                            email: company.email,
                        };
                    } else {
                        console.log('Invalid password');
                    }
                } else {
                    console.log('User not found');
                }

                return null;
            },
        }),
    ],
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: '/auth/signin',
    },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };