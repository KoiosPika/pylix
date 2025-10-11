"use client";
import { ScrollArea } from "@/components/ui/scroll-area"

export default function ObjectBar() {

    function copyToclipboard(text: string) {
        navigator.clipboard.writeText(text)
    }
    return (
        <div className="h-100 w-230 rounded-lg border-2 border-gray-300">
            <div className="h-15 w-full bg-[#21262C] rounded-t-lg border-b-2 border-gray-300 flex items-center">
                <p className="text-[30px] font-bold text-white ml-5">The Charge Objects</p>
            </div>
            <div className="h-180 w-full bg-[#1B1E25] rounded-b-lg border-b-2 border-gray-300 flex flex-col gap-3">
                <ScrollArea className="h-full w-full">
                    <div className="text-white text-[30px] whitespace-pre-line m-6">
                        {`{
                    "id": "ch_3MmlLrLkdIwHu7ix0snN0B15"
                    "object": "charge",
                    "amount": 1099,
                    "amount_captured": 1099,
                    "amount_refunded": 0,
                    "application": null,
                    "application_fee": null,
                    "application_fee_amount": null,
                    "balance_transaction": "txn_3MmlLrLkdIwHu7ix0uke3Ezy",
                    "billing_details": {
                    "address": {
                            "city": null,
                            "country": null,
                            "line1": null,
                            "line2": null,
                            "postal_code": null,
                            "state": null
                    }`}
                    <br/>
                        {`{
                    "id": "ch_3MmlLrLkdIwHu7ix0snN0B15"
                    "object": "charge",
                    "amount": 1099,
                    "amount_captured": 1099,
                    "amount_refunded": 0,
                    "application": null,
                    "application_fee": null,
                    "application_fee_amount": null,
                    "balance_transaction": "txn_3MmlLrLkdIwHu7ix0uke3Ezy",
                    "billing_details": {
                    "address": {
                            "city": null,
                            "country": null,
                            "line1": null,
                            "line2": null,
                            "postal_code": null,
                            "state": null
                    }`}
                     <br/>
                        {`{
                    "id": "ch_3MmlLrLkdIwHu7ix0snN0B15"
                    "object": "charge",
                    "amount": 1099,
                    "amount_captured": 1099,
                    "amount_refunded": 0,
                    "application": null,
                    "application_fee": null,
                    "application_fee_amount": null,
                    "balance_transaction": "txn_3MmlLrLkdIwHu7ix0uke3Ezy",
                    "billing_details": {
                    "address": {
                            "city": null,
                            "country": null,
                            "line1": null,
                            "line2": null,
                            "postal_code": null,
                            "state": null
                    }`}
                    </div>
                </ScrollArea>
            </div>
        </div>
    )
}