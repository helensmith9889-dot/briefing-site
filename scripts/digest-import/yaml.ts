function needQuote(s: string): boolean {
  if (s === '') return true;
  if (/^(true|false|null)$/i.test(s)) return true;
  if (/^-?\d/.test(s)) return true;
  return /[:#{}[\],&*!|>'"%@`\n]/.test(s);
}

export function yamlQuote(s: string): string {
  return `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')}"`;
}

export function yamlScalar(s: string): string {
  return needQuote(s) ? yamlQuote(s) : s;
}
