import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const region = process.env.AWS_REGION ?? "ap-southeast-2";

export const tableName = process.env.TABLE_NAME ?? "";
export const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({ region }), {
  marshallOptions: { removeUndefinedValues: true },
});

export function requireTableName(): string {
  if (!tableName) throw new Error("TABLE_NAME is not configured");
  return tableName;
}
