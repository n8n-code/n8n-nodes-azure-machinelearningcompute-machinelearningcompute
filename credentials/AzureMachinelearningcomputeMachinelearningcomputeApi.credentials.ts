import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMachinelearningcomputeMachinelearningcomputeApi implements ICredentialType {
        name = 'N8nDevAzureMachinelearningcomputeMachinelearningcomputeApi';

        displayName = 'Azure Machinelearningcompute Machinelearningcompute API';

        icon: Icon = { light: 'file:../nodes/AzureMachinelearningcomputeMachinelearningcompute/azure-machinelearningcompute-machinelearningcompute.png', dark: 'file:../nodes/AzureMachinelearningcomputeMachinelearningcompute/azure-machinelearningcompute-machinelearningcompute.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Machinelearningcompute Machinelearningcompute API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
