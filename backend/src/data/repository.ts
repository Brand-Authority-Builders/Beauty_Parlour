import { DeleteCommand, GetCommand, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { dynamo, requireTableName } from "../config/dynamo";

type RecordValue = Record<string, unknown>;
const pk = (type: string) => `CONTENT#${type}`;
const sk = (id: string) => `ITEM#${id}`;

export async function getItem<T>(type: string, id: string): Promise<T | undefined> {
  const result = await dynamo.send(new GetCommand({ TableName: requireTableName(), Key: { PK: pk(type), SK: sk(id) } }));
  return result.Item?.data as T | undefined;
}

export async function listItems<T>(type: string): Promise<T[]> {
  const items: T[] = [];
  let ExclusiveStartKey: RecordValue | undefined;
  do {
    const result = await dynamo.send(new QueryCommand({ TableName: requireTableName(), KeyConditionExpression: "PK = :pk", ExpressionAttributeValues: { ":pk": pk(type) }, ExclusiveStartKey }));
    items.push(...(result.Items ?? []).map((item) => item.data as T));
    ExclusiveStartKey = result.LastEvaluatedKey as RecordValue | undefined;
  } while (ExclusiveStartKey);
  return items;
}

export async function putItem<T>(type: string, id: string, data: T, condition?: string): Promise<void> {
  await dynamo.send(new PutCommand({ TableName: requireTableName(), Item: { PK: pk(type), SK: sk(id), data }, ConditionExpression: condition }));
}

export async function deleteItem(type: string, id: string): Promise<void> {
  await dynamo.send(new DeleteCommand({ TableName: requireTableName(), Key: { PK: pk(type), SK: sk(id) } }));
}
