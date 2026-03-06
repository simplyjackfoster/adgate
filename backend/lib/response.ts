import { APIGatewayProxyResultV2 } from 'aws-lambda';

const CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
};

export function ok(body: unknown): APIGatewayProxyResultV2 {
    return { statusCode: 200, headers: { ...CORS, 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}

export function created(body: unknown): APIGatewayProxyResultV2 {
    return { statusCode: 201, headers: { ...CORS, 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}

export function notFound(message = 'Not found'): APIGatewayProxyResultV2 {
    return { statusCode: 404, headers: CORS, body: JSON.stringify({ error: message }) };
}

export function badRequest(message: string): APIGatewayProxyResultV2 {
    return { statusCode: 400, headers: CORS, body: JSON.stringify({ error: message }) };
}

export function serverError(err: unknown): APIGatewayProxyResultV2 {
    console.error(err);
    return { statusCode: 500, headers: CORS, body: JSON.stringify({ error: 'Internal server error' }) };
}
