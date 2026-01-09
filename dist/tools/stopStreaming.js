import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { beepClient } from './beepSDKClient.js';
export const stopStreamingInputSchema = z.object({
    invoiceId: z.string().describe('The ID of the invoice to stop streaming for.'),
    merchantId: z.string().describe('The merchant ID for authorization.'),
});
export async function stopStreaming(params) {
    const payload = {
        invoiceId: params.invoiceId,
    };
    try {
        const response = await beepClient.payments.stopStreaming(payload);
        return {
            content: [
                {
                    type: 'text',
                    text: `Streaming stopped successfully for invoice ID: ${response.invoiceId}. Reference keys: ${response.referenceKeys.join(', ')}`,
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
                    text: `Error stopping streaming: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            error: error,
        };
    }
}
export const stopStreamingTool = {
    name: 'stopStreamingTool',
    description: 'Stops the streaming for the given invoice',
    inputSchema: zodToJsonSchema(stopStreamingInputSchema),
    handler: stopStreaming,
};
