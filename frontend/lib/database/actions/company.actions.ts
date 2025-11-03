'use server'

import { connectToDatabase } from "@/lib/database";
import Company from "@/lib/database/models/company.model";

export const getCompanyByEmail = async (email: string) => {
    await connectToDatabase();
    const company = await Company.findOne({ email }).lean();
    return JSON.parse(JSON.stringify(company));
}

export const updateCompanyPassword = async (email: string, newPasswordHash: string) => {
    await connectToDatabase();
    const company = await Company.findOneAndUpdate(
        { email },
        { passwordHash: newPasswordHash, firstTimeLogIn: false },
        { new: true }
    ).lean();
    return JSON.parse(JSON.stringify(company));
}