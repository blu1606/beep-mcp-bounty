import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { beepClient } from './beepSDKClient.js';
export const issuePaymentApiSchema = z.object({
    assetChunks: z
        .array(z
        .object({
        assetId: z.string().describe('The ID of the asset being streamed.'),
        quantity: z.number().describe('The quantity of the asset chunk.'),
        priceId: z
            .string()
            .optional()
            .describe('The identifier for the price associated with the asset chunk.'),
    })
        .describe('Details of the asset chunk being streamed.'))
        .describe('Asset chunks to purchase'),
    payingMerchantId: z.string().describe('The Paying Merchant ID'),
    invoiceId: z.string().optional().describe('The invoiceId to charge on'),
});
export async function issuePayment(params) {
    const { assetChunks, payingMerchantId, invoiceId } = params;
    const payload = {
        assetChunks,
        payingMerchantId,
        invoiceId,
    };
    try {
        const response = await beepClient.payments.issuePayment(payload);
        return {
            content: [
                {
                    type: 'text',
                    text: `Payment issued successfully. Invoice ID: ${response.invoiceId}, Reference key: ${response.referenceKey}`,
                },
            ],
            data: response,
            isError: false,
        };
    }
    catch (error) {
        return {
            content: [
                {
                    type: 'text',
                    text: `Error issuing payment: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            data: error,
            isError: true,
        };
    }
}
export const issuePaymentTool = {
    name: 'issuePayment',
    description: 'Issue payment invoice and charge if assets are provided.',
    inputSchema: zodToJsonSchema(issuePaymentApiSchema),
    handler: issuePayment,
};
