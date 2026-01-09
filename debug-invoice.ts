import 'dotenv/config';
import { BeepClient, SupportedToken } from '@beep-it/sdk-core';
import * as fs from 'fs';

async function main() {
    const client = new BeepClient({ apiKey: process.env.BEEP_API_KEY! });

    try {
        console.log('Creating invoice without token...');
        const invoice = await client.invoices.createInvoice({
            description: 'Debug Bounty No Token',
            amount: '0.10',
            // token: Omitted
            payerType: 'customer_wallet',
        });

        console.log('Invoice:', JSON.stringify(invoice, null, 2));
    } catch (error) {
        console.error('Error:', error);
    }
}

main();
