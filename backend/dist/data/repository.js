"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getItem = getItem;
exports.listItems = listItems;
exports.putItem = putItem;
exports.deleteItem = deleteItem;
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const dynamo_1 = require("../config/dynamo");
const pk = (type) => `CONTENT#${type}`;
const sk = (id) => `ITEM#${id}`;
async function getItem(type, id) {
    const result = await dynamo_1.dynamo.send(new lib_dynamodb_1.GetCommand({ TableName: (0, dynamo_1.requireTableName)(), Key: { PK: pk(type), SK: sk(id) } }));
    return result.Item?.data;
}
async function listItems(type) {
    const items = [];
    let ExclusiveStartKey;
    do {
        const result = await dynamo_1.dynamo.send(new lib_dynamodb_1.QueryCommand({ TableName: (0, dynamo_1.requireTableName)(), KeyConditionExpression: "PK = :pk", ExpressionAttributeValues: { ":pk": pk(type) }, ExclusiveStartKey }));
        items.push(...(result.Items ?? []).map((item) => item.data));
        ExclusiveStartKey = result.LastEvaluatedKey;
    } while (ExclusiveStartKey);
    return items;
}
async function putItem(type, id, data, condition) {
    await dynamo_1.dynamo.send(new lib_dynamodb_1.PutCommand({ TableName: (0, dynamo_1.requireTableName)(), Item: { PK: pk(type), SK: sk(id), data }, ConditionExpression: condition }));
}
async function deleteItem(type, id) {
    await dynamo_1.dynamo.send(new lib_dynamodb_1.DeleteCommand({ TableName: (0, dynamo_1.requireTableName)(), Key: { PK: pk(type), SK: sk(id) } }));
}
