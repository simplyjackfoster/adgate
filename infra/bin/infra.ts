#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { AdGateStack } from '../lib/adgate-stack';

const app = new cdk.App();
new AdGateStack(app, 'AdGateStack', {
    env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
    // For production we'd explicitly set:
    // env: { account: '123456789012', region: 'us-east-1' },
});
