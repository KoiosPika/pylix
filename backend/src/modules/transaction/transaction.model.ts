import {Model, models, model, Document, Schema} from "mongoose"


// Define the ITransaction interface
export interface ITransaction extends Document {
    _id: string;
    CompanyId: string;
    userWallet: string;
    CoinId: string;
    amount: string;
    signature: string;
    idempotencyKey: string;
    createdAt: Date;
    updatedAt: Date;
}

// Define the Transaction schema
const TransactionSchema = new Schema({
    CompanyId: { type: Schema.Types.ObjectId, required: true, index: true, ref: "Company" },
    CoinId: { type: Schema.Types.ObjectId, required: true, index: true, ref: "Coin" },
    userWallet: { type: String, required: true, index: true },
    amount: { type: String, required: true },
    signature: { type: String, required: true },
    idempotencyKey: { type: String, required: true, index: true },
    createdAt: { type: Date, default: () => new Date() },
    updatedAt: { type: Date, default: () => new Date() },
})

// Update updatedAt before saving
TransactionSchema.pre("save", function(next) {
    (this as any).updatedAt = new Date();
    next();
});

const Transaction = models.Transaction as Model<ITransaction> || model('Transaction', TransactionSchema);

export default Transaction;