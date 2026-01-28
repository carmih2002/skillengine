// ── Safe Expression Parser (NO eval) ──
// Supports: numbers, +, -, *, /, ^, parentheses, predefined variables

type Token =
  | { type: "number"; value: number }
  | { type: "op"; value: string }
  | { type: "paren"; value: "(" | ")" }
  | { type: "var"; value: string };

const ALLOWED_VARS = ["distance", "g", "y0", "hoopheight", "pi"];

function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const s = expr.replace(/\s+/g, "");

  while (i < s.length) {
    const c = s[i];

    if ("0123456789.".includes(c)) {
      let num = "";
      while (i < s.length && "0123456789.".includes(s[i])) {
        num += s[i++];
      }
      const val = parseFloat(num);
      if (isNaN(val)) throw new Error(`Invalid number: ${num}`);
      tokens.push({ type: "number", value: val });
      continue;
    }

    if ("+-*/^".includes(c)) {
      tokens.push({ type: "op", value: c });
      i++;
      continue;
    }

    if (c === "(" || c === ")") {
      tokens.push({ type: "paren", value: c });
      i++;
      continue;
    }

    if (/[a-zA-Z_]/.test(c)) {
      let name = "";
      while (i < s.length && /[a-zA-Z_0-9]/.test(s[i])) {
        name += s[i++];
      }
      const lower = name.toLowerCase();
      if (!ALLOWED_VARS.includes(lower)) {
        throw new Error(`Unknown variable: "${name}". Allowed: ${ALLOWED_VARS.join(", ")}`);
      }
      tokens.push({ type: "var", value: lower });
      continue;
    }

    throw new Error(`Unexpected character: "${c}"`);
  }

  return tokens;
}

// Recursive descent parser: expr -> term ((+|-) term)*
// term -> factor ((*|/) factor)*
// factor -> base (^ factor)?
// base -> NUMBER | VAR | '(' expr ')'

function parseExpr(tokens: Token[], pos: { i: number }, vars: Record<string, number>): number {
  let left = parseTerm(tokens, pos, vars);
  while (pos.i < tokens.length && tokens[pos.i].type === "op" && (tokens[pos.i].value === "+" || tokens[pos.i].value === "-")) {
    const op = tokens[pos.i++].value;
    const right = parseTerm(tokens, pos, vars);
    left = op === "+" ? left + right : left - right;
  }
  return left;
}

function parseTerm(tokens: Token[], pos: { i: number }, vars: Record<string, number>): number {
  let left = parseFactor(tokens, pos, vars);
  while (pos.i < tokens.length && tokens[pos.i].type === "op" && (tokens[pos.i].value === "*" || tokens[pos.i].value === "/")) {
    const op = tokens[pos.i++].value;
    const right = parseFactor(tokens, pos, vars);
    left = op === "*" ? left * right : left / right;
  }
  return left;
}

function parseFactor(tokens: Token[], pos: { i: number }, vars: Record<string, number>): number {
  let base = parseBase(tokens, pos, vars);
  if (pos.i < tokens.length && tokens[pos.i].type === "op" && tokens[pos.i].value === "^") {
    pos.i++;
    const exp = parseFactor(tokens, pos, vars);
    base = Math.pow(base, exp);
  }
  return base;
}

function parseBase(tokens: Token[], pos: { i: number }, vars: Record<string, number>): number {
  if (pos.i >= tokens.length) throw new Error("Unexpected end of expression");
  const t = tokens[pos.i];

  // Handle unary minus
  if (t.type === "op" && t.value === "-") {
    pos.i++;
    return -parseBase(tokens, pos, vars);
  }

  if (t.type === "number") {
    pos.i++;
    return t.value;
  }

  if (t.type === "var") {
    pos.i++;
    const val = vars[t.value];
    if (val === undefined) throw new Error(`Variable "${t.value}" has no value`);
    return val;
  }

  if (t.type === "paren" && t.value === "(") {
    pos.i++;
    const val = parseExpr(tokens, pos, vars);
    if (pos.i >= tokens.length || tokens[pos.i].type !== "paren" || tokens[pos.i].value !== ")") {
      throw new Error("Missing closing parenthesis");
    }
    pos.i++;
    return val;
  }

  throw new Error(`Unexpected token: ${JSON.stringify(t)}`);
}

export interface ParseResult {
  success: boolean;
  value?: number;
  error?: string;
}

export function safeEval(expression: string, variables: Record<string, number>): ParseResult {
  try {
    if (!expression.trim()) return { success: false, error: "Empty expression" };
    const tokens = tokenize(expression);
    const pos = { i: 0 };
    const allVars: Record<string, number> = { ...variables, pi: Math.PI };
    const value = parseExpr(tokens, pos, allVars);
    if (pos.i < tokens.length) throw new Error("Unexpected tokens after expression");
    if (!isFinite(value)) throw new Error("Result is not a finite number");
    return { success: true, value };
  } catch (e: unknown) {
    return { success: false, error: (e as Error).message };
  }
}

export interface FunctionParseResult {
  v0?: number;
  theta?: number;
  errors: string[];
}

export function parseFunctionInput(code: string, variables: Record<string, number>): FunctionParseResult {
  const errors: string[] = [];
  let v0: number | undefined;
  let theta: number | undefined;

  const lines = code.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("//"));

  for (const line of lines) {
    const match = line.match(/^(v0|theta)\s*=\s*(.+)$/i);
    if (!match) {
      errors.push(`Invalid line: "${line}". Use format: v0 = <expr> or theta = <expr>`);
      continue;
    }
    const varName = match[1].toLowerCase();
    const expr = match[2];
    const result = safeEval(expr, variables);
    if (!result.success) {
      errors.push(`Error in ${varName}: ${result.error}`);
    } else {
      if (varName === "v0") v0 = result.value;
      else theta = result.value;
    }
  }

  if (v0 === undefined && errors.length === 0) errors.push("Missing v0 = <value>");
  if (theta === undefined && errors.length === 0) errors.push("Missing theta = <value>");

  return { v0, theta, errors };
}
