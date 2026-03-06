import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as lambda from 'aws-cdk-lib/aws-lambda-nodejs';
import { Runtime } from 'aws-cdk-lib/aws-lambda';
import * as apigwv2 from 'aws-cdk-lib/aws-apigatewayv2';
import * as integrations from 'aws-cdk-lib/aws-apigatewayv2-integrations';
import * as authorizers from 'aws-cdk-lib/aws-apigatewayv2-authorizers';
import * as events from 'aws-cdk-lib/aws-events';
import * as targets from 'aws-cdk-lib/aws-events-targets';
import * as ssm from 'aws-cdk-lib/aws-ssm';

export class AdGateStack extends cdk.Stack {
    constructor(scope: Construct, id: string, props?: cdk.StackProps) {
        super(scope, id, props);

        // 1. VPC (for securely connecting if Neon is private, otherwise standard internet access)
        const vpc = new ec2.Vpc(this, 'AdGateVpc', {
            maxAzs: 2,
            natGateways: 1, // Minimize cost while allowing Lambdas to reach internet (Neon, Auth0, Stripe)
        });

        // 2. DynamoDB Tables
        const qrCache = new dynamodb.Table(this, 'QRCacheTable', {
            tableName: 'adgate-qr-cache',
            partitionKey: { name: 'code', type: dynamodb.AttributeType.STRING },
            billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
            timeToLiveAttribute: 'ttl',
            removalPolicy: cdk.RemovalPolicy.DESTROY,
        });

        const freqCaps = new dynamodb.Table(this, 'FreqCapsTable', {
            tableName: 'adgate-freq-caps',
            partitionKey: { name: 'deviceHash', type: dynamodb.AttributeType.STRING },
            billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
            timeToLiveAttribute: 'ttl',
            removalPolicy: cdk.RemovalPolicy.DESTROY,
        });

        // 3. S3 Bucket & CloudFront for Creatives
        const creativesBucket = new s3.Bucket(this, 'CreativesBucket', {
            cors: [
                {
                    allowedOrigins: ['*'],
                    allowedMethods: [s3.HttpMethods.GET, s3.HttpMethods.PUT],
                    allowedHeaders: ['*'],
                },
            ],
            removalPolicy: cdk.RemovalPolicy.RETAIN,
            autoDeleteObjects: false,
        });

        const creativesDistribution = new cloudfront.Distribution(this, 'CreativesDist', {
            defaultBehavior: {
                origin: new origins.S3Origin(creativesBucket),
                viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
                cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
            },
        });

        // 4. API Gateway HTTP API
        const httpApi = new apigwv2.HttpApi(this, 'AdGateApi', {
            corsPreflight: {
                allowOrigins: ['*'],
                allowMethods: [apigwv2.CorsHttpMethod.ANY],
                allowHeaders: ['Content-Type', 'Authorization'],
            },
        });

        // Auth0 Authorizer Middleware Lambda
        const authHandler = new lambda.NodejsFunction(this, 'AuthAuthorizer', {
            entry: '../backend/middleware/auth-authorizer.ts',
            runtime: Runtime.NODEJS_20_X,
            bundling: { minify: true },
        });

        // We grant IAM permissions so Lambda can read SSM params
        const grantSsmRead = (fn: lambda.NodejsFunction) => {
            fn.addToRolePolicy(new cdk.aws_iam.PolicyStatement({
                actions: ['ssm:GetParameters', 'ssm:GetParameter'],
                resources: [`arn:aws:ssm:${this.region}:${this.account}:parameter/adgate/prod/*`],
            }));
        };
        grantSsmRead(authHandler);

        const authorizer = new authorizers.HttpLambdaAuthorizer('Auth0Authorizer', authHandler, {
            responseTypes: [authorizers.HttpLambdaResponseType.SIMPLE],
            resultsCacheTtl: cdk.Duration.seconds(300),
        });

        // Helper to create Lambdas
        const createLambda = (id: string, entry: string, environment?: Record<string, string>) => {
            const fn = new lambda.NodejsFunction(this, id, {
                entry,
                runtime: Runtime.NODEJS_20_X,
                vpc,
                vpcSubnets: { subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS },
                timeout: cdk.Duration.seconds(10),
                memorySize: 1024,
                environment: {
                    NODE_ENV: 'production',
                    CREATIVES_BUCKET: creativesBucket.bucketName,
                    ...environment,
                },
                bundling: { minify: true },
            });
            grantSsmRead(fn);
            return fn;
        };

        // --- Endpoints ---
        const scanFn = createLambda('ScanFn', '../backend/functions/scan/handler.ts');
        qrCache.grantReadWriteData(scanFn);

        const impressionsFn = createLambda('ImpressionsFn', '../backend/functions/impressions/handler.ts');

        const restProfileFn = createLambda('RestProfileFn', '../backend/functions/restaurants/handlers/get-profile.ts');
        const restAnalyticsFn = createLambda('RestAnalyticsFn', '../backend/functions/restaurants/handlers/analytics.ts');
        const restGetNetworksFn = createLambda('RestGetNetworksFn', '../backend/functions/restaurants/handlers/networks-get.ts');
        const restPutNetworksFn = createLambda('RestPutNetworksFn', '../backend/functions/restaurants/handlers/networks-put.ts');

        const qrListFn = createLambda('QrListFn', '../backend/functions/qr-codes/handlers/list.ts');
        const qrCreateFn = createLambda('QrCreateFn', '../backend/functions/qr-codes/handlers/create.ts');

        const campListFn = createLambda('CampListFn', '../backend/functions/campaigns/handlers/list.ts');
        const campCreateFn = createLambda('CampCreateFn', '../backend/functions/campaigns/handlers/create.ts');

        const creativesPresignFn = createLambda('CreativesPresignFn', '../backend/functions/creatives/handlers/presigned-url.ts');
        creativesBucket.grantWrite(creativesPresignFn);

        const walletTopupFn = createLambda('WalletTopupFn', '../backend/functions/wallet/handlers/topup.ts');
        const walletWebhookFn = createLambda('WalletWebhookFn', '../backend/functions/wallet/handlers/webhook.ts');
        const reportsFn = createLambda('ReportsFn', '../backend/functions/reports/handler.ts');

        // API Routes
        httpApi.addRoutes({
            path: '/scan/{qrCode}',
            methods: [apigwv2.HttpMethod.GET],
            integration: new integrations.HttpLambdaIntegration('ScanInteg', scanFn),
        });

        httpApi.addRoutes({
            path: '/impressions',
            methods: [apigwv2.HttpMethod.POST],
            integration: new integrations.HttpLambdaIntegration('ImpressionsInteg', impressionsFn),
        });

        httpApi.addRoutes({
            path: '/wallet/webhook',
            methods: [apigwv2.HttpMethod.POST],
            integration: new integrations.HttpLambdaIntegration('WalletWebhookInteg', walletWebhookFn),
        });

        const addAuthRoute = (path: string, methods: apigwv2.HttpMethod[], fn: lambda.NodejsFunction) => {
            httpApi.addRoutes({
                path,
                methods,
                integration: new integrations.HttpLambdaIntegration(`${fn.node.id}Integ`, fn),
                authorizer,
            });
        };

        addAuthRoute('/restaurants/me', [apigwv2.HttpMethod.GET], restProfileFn);
        addAuthRoute('/restaurants/me/networks', [apigwv2.HttpMethod.GET], restGetNetworksFn);
        addAuthRoute('/restaurants/me/networks', [apigwv2.HttpMethod.PUT], restPutNetworksFn);
        addAuthRoute('/analytics/overview', [apigwv2.HttpMethod.GET], restAnalyticsFn);
        addAuthRoute('/qr-codes', [apigwv2.HttpMethod.GET], qrListFn);
        addAuthRoute('/qr-codes', [apigwv2.HttpMethod.POST], qrCreateFn);
        addAuthRoute('/campaigns', [apigwv2.HttpMethod.GET], campListFn);
        addAuthRoute('/campaigns', [apigwv2.HttpMethod.POST], campCreateFn);
        addAuthRoute('/creatives/upload-url', [apigwv2.HttpMethod.GET], creativesPresignFn);
        addAuthRoute('/wallet/topup', [apigwv2.HttpMethod.POST], walletTopupFn);
        addAuthRoute('/reports', [apigwv2.HttpMethod.GET], reportsFn);

        // 5. Cron Jobs
        const payoutFn = createLambda('PayoutFn', '../backend/functions/payout/handler.ts');
        new events.Rule(this, 'PayoutCron', {
            schedule: events.Schedule.cron({ day: '1', hour: '0', minute: '0' }), // 1st of month
            targets: [new targets.LambdaFunction(payoutFn)],
        });

        const cleanupFn = createLambda('CleanupFn', '../backend/functions/cleanup/handler.ts');
        new events.Rule(this, 'CleanupCron', {
            schedule: events.Schedule.cron({ hour: '2', minute: '0' }), // Nightly at 2am
            targets: [new targets.LambdaFunction(cleanupFn)],
        });

        // Outputs
        new cdk.CfnOutput(this, 'HttpApiUrl', { value: httpApi.url! });
        new cdk.CfnOutput(this, 'CloudFrontUrl', { value: creativesDistribution.domainName });
    }
}
