// infer_schema_from_masy.js
import fs from "fs";
import path from "path";

const INPUT_FILE = process.argv[2] || "skladnik_masy_details_100.json";
// np: node infer_schema_from_masy.js skladnik_masy_details_100.json

const OUTPUT_SCHEMA = path.join(process.cwd(), "skladnik_masy_schema.json");
const OUTPUT_MERGED = path.join(process.cwd(), "skladnik_masy_merged_example.json");
const OUTPUT_TYPES  = path.join(process.cwd(), "skladnik_masy_schema_types.txt");

/**
 * Schema node format:
 * - primitives: { kind: 'primitive', types: Set(['string','number',...]) }
 * - object:    { kind: 'object', props: Map(key -> schemaNode), optional: Set(keysThatWereMissingSometimes) }
 * - array:     { kind: 'array', item: schemaNode }
 */

const isPlainObject = (v) =>
  v != null && typeof v === "object" && !Array.isArray(v);

const primitiveTypeOf = (v) => {
  if (v === null) return "null";
  if (v === undefined) return "undefined";
  if (Array.isArray(v)) return "array";
  const t = typeof v;
  if (t === "string" || t === "number" || t === "boolean") return t;
  if (t === "object") return "object";
  return "unknown";
};

const createPrimitiveNode = (type) => ({
  kind: "primitive",
  types: new Set([type]),
});

const mergePrimitive = (a, b) => {
  const out = createPrimitiveNode("null");
  out.types = new Set([...(a?.types || []), ...(b?.types || [])]);
  return out;
};

const mergeNodes = (a, b) => {
  if (!a) return b;
  if (!b) return a;

  // If either is primitive and other is not, keep union as primitive+object/array info in a readable way:
  // Easiest: treat mismatch by converting to primitive union "mixed"
  if (a.kind !== b.kind) {
    // Collapse to primitive union describing both kinds
    const types = new Set();
    const addKindAsType = (n) => {
      if (n.kind === "primitive") for (const t of n.types) types.add(t);
      else types.add(n.kind); // 'object' or 'array'
    };
    addKindAsType(a);
    addKindAsType(b);
    return { kind: "primitive", types };
  }

  if (a.kind === "primitive") {
    return mergePrimitive(a, b);
  }

  if (a.kind === "array") {
    return { kind: "array", item: mergeNodes(a.item, b.item) };
  }

  if (a.kind === "object") {
    const out = { kind: "object", props: new Map(), optional: new Set() };

    // keys union
    const keys = new Set([
      ...Array.from(a.props.keys()),
      ...Array.from(b.props.keys()),
    ]);

    for (const key of keys) {
      const aHas = a.props.has(key);
      const bHas = b.props.has(key);

      if (!aHas || !bHas) out.optional.add(key);

      const merged = mergeNodes(a.props.get(key), b.props.get(key));
      out.props.set(key, merged);
    }

    // optional union too
    for (const k of a.optional || []) out.optional.add(k);
    for (const k of b.optional || []) out.optional.add(k);

    return out;
  }

  return a;
};

const inferNode = (value) => {
  const t = primitiveTypeOf(value);

  if (t === "array") {
    const arr = value;
    if (!arr.length) {
      // unknown item type
      return { kind: "array", item: createPrimitiveNode("unknown") };
    }
    let itemNode = null;
    for (const el of arr) {
      itemNode = mergeNodes(itemNode, inferNode(el));
    }
    return { kind: "array", item: itemNode };
  }

  if (t === "object") {
    const obj = value;
    const node = { kind: "object", props: new Map(), optional: new Set() };
    for (const [k, v] of Object.entries(obj)) {
      node.props.set(k, inferNode(v));
    }
    return node;
  }

  return createPrimitiveNode(t);
};

// Convert schema node to JSON-friendly object (no Set/Map)
const nodeToSerializable = (node) => {
  if (!node) return null;
  if (node.kind === "primitive") {
    return { kind: "primitive", types: Array.from(node.types).sort() };
  }
  if (node.kind === "array") {
    return { kind: "array", item: nodeToSerializable(node.item) };
  }
  if (node.kind === "object") {
    const propsObj = {};
    for (const [k, v] of node.props.entries()) {
      propsObj[k] = nodeToSerializable(v);
    }
    return {
      kind: "object",
      props: propsObj,
      optional: Array.from(node.optional || []).sort(),
    };
  }
  return { kind: "primitive", types: ["unknown"] };
};

// Pretty type format: "string | null" etc.
const nodeToTypeString = (node) => {
  if (!node) return "unknown";

  if (node.kind === "primitive") {
    const types = Array.from(node.types);
    const mapped = types.map((t) => {
      if (t === "object") return "Record<string, any>";
      if (t === "array") return "any[]";
      if (t === "undefined") return "undefined";
      if (t === "null") return "null";
      if (t === "unknown") return "unknown";
      return t; // string/number/boolean
    });
    return mapped.sort().join(" | ");
  }

  if (node.kind === "array") {
    return `${nodeToTypeString(node.item)}[]`;
  }

  if (node.kind === "object") {
    return "object";
  }

  return "unknown";
};

// Create "merged example" with all keys, missing ones set to null
const buildMergedExample = (schemaNode) => {
  if (!schemaNode) return null;

  if (schemaNode.kind === "primitive") {
    // for merged example we put null as placeholder
    return null;
  }

  if (schemaNode.kind === "array") {
    // keep empty array as placeholder
    return [];
  }

  if (schemaNode.kind === "object") {
    const out = {};
    for (const [k, v] of schemaNode.props.entries()) {
      out[k] = buildMergedExample(v);
    }
    return out;
  }

  return null;
};

// Build a "types map" object mirroring JSON shape but with type strings
const buildTypeMap = (schemaNode) => {
  if (!schemaNode) return "unknown";

  if (schemaNode.kind === "primitive") return nodeToTypeString(schemaNode);

  if (schemaNode.kind === "array") {
    return { __type: nodeToTypeString(schemaNode), item: buildTypeMap(schemaNode.item) };
  }

  if (schemaNode.kind === "object") {
    const out = { __type: "object", __optionalKeys: Array.from(schemaNode.optional || []).sort() };
    for (const [k, v] of schemaNode.props.entries()) {
      out[k] = buildTypeMap(v);
    }
    return out;
  }

  return "unknown";
};

// Additionally dump a TS-like "fields: type" list for the deepest useful object ("result.aktualnyObiekt" etc.)
const printTypesLikeTS = (schemaNode, indent = 0) => {
  const pad = "  ".repeat(indent);

  if (!schemaNode) return `${pad}unknown`;

  if (schemaNode.kind === "primitive") {
    return `${pad}${nodeToTypeString(schemaNode)}`;
  }

  if (schemaNode.kind === "array") {
    return `${pad}${nodeToTypeString(schemaNode)}`;
  }

  if (schemaNode.kind === "object") {
    const lines = [];
    lines.push(`${pad}{`);
    for (const [k, v] of schemaNode.props.entries()) {
      const optionalMark = (schemaNode.optional?.has(k)) ? "?" : "";
      if (v.kind === "object") {
        lines.push(`${pad}  "${k}"${optionalMark}: ${printTypesLikeTS(v, indent + 1).trimStart()}`);
      } else if (v.kind === "array") {
        lines.push(`${pad}  "${k}"${optionalMark}: ${nodeToTypeString(v)}`);
      } else {
        lines.push(`${pad}  "${k}"${optionalMark}: ${nodeToTypeString(v)}`);
      }
    }
    lines.push(`${pad}}`);
    return lines.join("\n");
  }

  return `${pad}unknown`;
};

(() => {
  const raw = fs.readFileSync(INPUT_FILE, "utf-8");
  const data = JSON.parse(raw);

  if (!Array.isArray(data)) {
    throw new Error("Input JSON musi być tablicą (array) tych elementów.");
  }

  // infer schema across whole array
  let schema = null;
  for (const item of data) {
    schema = mergeNodes(schema, inferNode(item));
  }

  const schemaJson = nodeToSerializable(schema);
  const typeMap = buildTypeMap(schema);
  const mergedExample = buildMergedExample(schema);

  fs.writeFileSync(OUTPUT_SCHEMA, JSON.stringify({ schema: schemaJson, typeMap }, null, 2), "utf-8");
  fs.writeFileSync(OUTPUT_MERGED, JSON.stringify(mergedExample, null, 2), "utf-8");

  // TS-like dump (readable)
  const tsLike = printTypesLikeTS(schema);
  fs.writeFileSync(OUTPUT_TYPES, tsLike + "\n", "utf-8");

  console.log("✅ Gotowe:");
  console.log(" - schema:", OUTPUT_SCHEMA);
  console.log(" - merged example:", OUTPUT_MERGED);
  console.log(" - types txt:", OUTPUT_TYPES);
})();
