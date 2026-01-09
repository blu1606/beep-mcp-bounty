import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { MCPToolDefinition } from '../types/index.js';
import { beepClient } from './beepSDKClient.js';
import { SupportedToken } from '@beep-it/sdk-core';

export const createBountySchema = z.object({
    task: z.string().describe('The task description for the bounty'),
    amount: z.string().optional().describe('The bounty amount in USDC (default: 0.10)'),
});

export type CreateBountyInput = z.infer<typeof createBountySchema>;

export const createBounty = async (input: CreateBountyInput) => {
    try {
        const invoice = await beepClient.invoices.createInvoice({
            description: input.task,
            amount: input.amount || '0.10',
            token: SupportedToken.USDC,
            payerType: 'customer_wallet',
        });

        return {
            content: [
                {
                    type: 'text',
                    text: `🎯 Bounty "${input.task}" created!\n\n💰 Pay ${input.amount || '0.10'} USDC:\n${invoice.paymentUrl}\n\nInvoice ID: ${invoice.id}`,
                },
            ],
            isError: false,
        };
    } catch (error) {
        return {
            content: [
                {
                    type: 'text',
                    text: `❌ Failed to create bounty: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
};

export const createBountyTool: MCPToolDefinition = {
    name: 'createBounty',
    description: 'Create a new bounty with a task description and optional amount (USDC)',
    inputSchema: zodToJsonSchema(createBountySchema),
    handler: createBounty,
};
