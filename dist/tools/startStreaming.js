import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { beepClient } from './beepSDKClient.js';
const startStreamingInputSchema = z.object({
    invoiceId: z.string().describe('The ID of the invoice to start streaming for.'),
    merchantId: z.string().describe('The merchant ID for authorization.'),
});
export async function startStreaming(params) {
    const payload = {
        invoiceId: params.invoiceId,
    };
    try {
        const response = await beepClient.payments.startStreaming(payload);
        return {
            content: [
                {
                    type: 'text',
                    text: `Streaming started successfully for invoice ID: ${response.invoiceId}`,
                },
            ],
            data: response,
        };
    }
    catch (error) {
        return {
            content: [
                {
                    type: 'text',
                    text: `Error starting streaming: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            error: error,
        };
    }
}
export const startStreamingTool = {
    name: 'startStreamingTool',
    description: 'Starts the streaming for the given invoice',
    inputSchema: zodToJsonSchema(startStreamingInputSchema),
    handler: startStreaming,
};
