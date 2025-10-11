import mongoose from "mongoose";
import { Document, Model, Schema } from "mongoose";

export interface ICoin extends Document {
    Company: mongoose.Types.ObjectId;
    name: string;
    symbol: string;
    decimals: number;
    initialSupply: number;
    maxSupply?: number;
    mintable: boolean;
    burnable: boolean;
    distribution: Record<string, number>;
    ownerWallet: string;
    admins: string[];
    chain: 'ethereum' | 'polygon' | 'bsc' | 'solana';
    contractAddress?: string;
    networkId?: number;
    status: 'draft' | 'deployed' | 'archived';
    transferable: boolean;
    taxFee: number;
    useCases: string[];
    createdAt: Date;
}

const CoinSchema = new Schema({
  Company: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
  name: { type: String, required: true },
  symbol: { type: String, required: true, unique: true },
  decimals: { type: Number, default: 18 },

  // Supply & Tokenomics
  initialSupply: { type: Number, required: true },
  maxSupply: { type: Number },
  mintable: { type: Boolean, default: false },
  burnable: { type: Boolean, default: false },
  distribution: { type: Object }, // { company: 50, marketing: 30, airdrop: 20 }

  // Ownership
  ownerWallet: { type: String, required: true },
  admins: [{ type: String }],

  // Deployment
  chain: { type: String, enum: ['ethereum', 'polygon', 'bsc', 'solana'], required: true },
  contractAddress: { type: String },
  networkId: { type: Number },
  status: { type: String, enum: ['draft', 'deployed', 'archived'], default: 'draft' },

  // Extra Features
  transferable: { type: Boolean, default: true },
  taxFee: { type: Number, default: 0 },
  useCases: [{ type: String }],
  
  createdAt: { type: Date, default: Date.now }
});

const Coin: Model<ICoin> = mongoose.models.Coin || mongoose.model<ICoin>('Coin', CoinSchema);

export default Coin;

