import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { beepClient } from './beepSDKClient.js';
// Zod schema (no parameters needed)
export const checkBeepApiSchema = z.object({});
/**
 * Checks the status of the BEEP API using the SDK.
 * @returns The API status.
 */
export async function checkBeepApi(params) {
    try {
        const status = await beepClient.healthCheck();
        return {
            status,
            timestamp: new Date().toISOString(),
        };
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        console.error('Error checking BEEP API status:', errorMessage);
        return { error: `Failed to connect to BEEP API: ${errorMessage}` };
    }
}
/**
 * MCP Tool Definition with Zod schema
 */
export const checkBeepApiTool = {
    name: 'checkBeepApi',
    description: 'Check the status of the BEEP API using the SDK',
    inputSchema: zodToJsonSchema(checkBeepApiSchema),
    handler: checkBeepApi,
};
