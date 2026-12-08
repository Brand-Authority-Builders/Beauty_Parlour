"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dynamo = exports.tableName = void 0;
exports.requireTableName = requireTableName;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const region = process.env.AWS_REGION ?? "ap-southeast-2";
exports.tableName = process.env.TABLE_NAME ?? "";
exports.dynamo = lib_dynamodb_1.DynamoDBDocumentClient.from(new client_dynamodb_1.DynamoDBClient({ region }), {
    marshallOptions: { removeUndefinedValues: true },
});
function requireTableName() {
    if (!exports.tableName)
        throw new Error("TABLE_NAME is not configured");
    return exports.tableName;
}
