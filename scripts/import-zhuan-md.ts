#!/usr/bin/env node
import { helpText, parseArgs, run } from './zhuan-md-import/cli.ts';

const opts = parseArgs(process.argv);
if (opts.inputs.includes('__help__')) {
  process.stdout.write(helpText());
  process.exit(0);
}

try {
  const result = await run(opts);
  if (result.written === 0 && result.skipped.length === 0 && result.items.length === 0) {
    process.exitCode = result.date ? 0 : 1;
  }
  console.log(
    `\n完成：归档日 ${result.date || '—'}，合格 ${result.items.length} 篇，写入 ${result.written} 篇，跳过 ${result.skipped.length} 篇。${opts.dryRun ? '（dry-run，未写盘）' : ''}`,
  );
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
