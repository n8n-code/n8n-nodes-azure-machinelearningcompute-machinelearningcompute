import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMachinelearningcomputeMachinelearningcompute implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Machinelearningcompute Machinelearningcompute',
                name: 'N8nDevAzureMachinelearningcomputeMachinelearningcompute',
                icon: { light: 'file:./azure-machinelearningcompute-machinelearningcompute.png', dark: 'file:./azure-machinelearningcompute-machinelearningcompute.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'APIs manage Azure ML Compute: create, update, get, patch clusters.',
                defaults: { name: 'Azure Machinelearningcompute Machinelearningcompute' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMachinelearningcomputeMachinelearningcomputeApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
