"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = void 0;
// DynamoDB access lives in ./dynamo and ../data/repository.
// This module remains only to avoid a breaking source-file import for local tooling.
var dynamo_1 = require("./dynamo");
Object.defineProperty(exports, "default", { enumerable: true, get: function () { return dynamo_1.dynamo; } });
