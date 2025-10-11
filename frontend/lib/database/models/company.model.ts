import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ICompany extends Document {
    companyName: string;
    companyEmail: string;
    passwordHash: string;
    companyAvatar: string;
    createdAt: Date;
}

const CompanySchema: Schema = new Schema({
    companyName: { type: String, required: true, unique: true },
    companyEmail: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    companyAvatar: { type: String, required: false },
    createdAt: { type: Date, default: Date.now },
});

const Company: Model<ICompany> = mongoose.models.Company || mongoose.model<ICompany>('Company', CompanySchema);

export default Company;