import Ajv from "ajv";
import addFormats from "ajv-formats";

export const ajv = new Ajv();
addFormats(ajv);

export const stepSchemas = [
  {
    $id: "step1",
    type: "object",
    properties: {
      name: { type: "string", minLength: 1 },
    },
    required: ["name"],
    additionalProperties: false,
  },
  {
    $id: "step2",
    type: "object",
    properties: {
      email: { type: "string", format: "email" },
    },
    required: ["email"],
    additionalProperties: false,
  },
];

