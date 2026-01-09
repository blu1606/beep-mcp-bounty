import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { MCPToolDefinition } from '../types/index.js';
import { beepClient } from './beepSDKClient.js';

export const verifyTransactionSchema = z.object({
    receiptId: z.string().optional().describe('The receipt ID associated with the bounty to verify'),
    invoiceId: z.string().optional().describe('The invoice ID associated with the bounty to verify'),
});

export type VerifyInput = z.infer<typeof verifyTransactionSchema>;

export const verifyTransaction = async (input: VerifyInput) => {
    const id = input.invoiceId || input.receiptId;
    if (!id || id.length < 10) {
        return {
            content: [
                {
                    type: 'text',
                    text: '❌ Invalid ID. Use full invoice/receipt ID from createBounty (must be at least 10 chars)',
                },
            ],
            isError: true,
        };
    }

    try {
        const invoice = await beepClient.invoices.getInvoice(id);

        if (invoice.status === 'paid') {
            return {
                content: [
                    {
                        type: 'text',
                        text: `✅ Bounty payment VERIFIED!\n\nStatus: ${invoice.status}\nInvoice ID: ${invoice.id}`,
                    },
                ],
                isError: false,
            };
        } else {
            return {
                content: [
                    {
                        type: 'text',
                        text: `⚠️ Bounty payment status: ${invoice.status}\nInvoice ID: ${invoice.id}`,
                    },
                ],
                isError: false,
            };
        }
    } catch (error) {
        return {
            content: [{ type: 'text', text: `❌ Verify failed: ${error instanceof Error ? error.message : String(error)}` }],
            isError: true,
        };
    }
};

export const verifyTransactionTool: MCPToolDefinition = {
    name: 'verifyTransaction',
    description: 'Verify a transaction using its receipt ID or invoice ID',
    inputSchema: zodToJsonSchema(verifyTransactionSchema),
    handler: verifyTransaction,
};
