'use server'

import { connectToDatabase } from "@/lib/database";
import Company from "@/lib/database/models/company.model";

// Function to get a company by its email
export const getCompanyByEmail = async (email: string) => {
    await connectToDatabase();
    const company = await Company.findOne({ email }).lean();
    return JSON.parse(JSON.stringify(company));
}

// Function to update a company's password
export const updateCompanyPassword = async (email: string, newPasswordHash: string) => {
    await connectToDatabase();
    const company = await Company.findOneAndUpdate(
        { email },
        { passwordHash: newPasswordHash, firstTimeLogIn: false },
        { new: true }
    ).lean();
    return JSON.parse(JSON.stringify(company));
}

// Function to update company details
export const updateCompanyDetails = async (email: string, updatedData: { name?: string; email?: string; password?: string; logo?: string }) => {
    await connectToDatabase();
    const company = await Company.findOneAndUpdate(
        { email },
        { email: updatedData.email, name: updatedData.name, logo: updatedData.logo, passwordHash: updatedData.password },
        { new: true }
    ).lean();
    return JSON.parse(JSON.stringify(company));
}