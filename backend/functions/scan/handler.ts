import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';
import { getScanData } from './service';

export const handler = async (
    event: APIGatewayProxyEventV2
): Promise<APIGatewayProxyResultV2> => {
    try {
        const qrCode = event.pathParameters?.qrCode;
        if (!qrCode) return { statusCode: 400, body: JSON.stringify({ error: 'Missing QR code' }) };

        const data = await getScanData(qrCode);
        return {
            statusCode: 200,
            body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json' },
        };
    } catch (error) {
        return { statusCode: 500, body: JSON.stringify({ error: 'Internal server error' }) };
    }
};
