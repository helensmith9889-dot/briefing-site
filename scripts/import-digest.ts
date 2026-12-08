#!/usr/bin/env node
import { helpText, parseArgs, run } from './digest-import/cli.ts';

const opts = parseArgs(process.argv);
if (opts.inputs.includes('__help__')) {
  process.stdout.write(helpText());
  process.exit(0);
}

try {
  const days = await run(opts);
  const written = days.filter((d) => d.items.length > 0);
  const skipped = days.filter((d) => d.items.length === 0);
  console.log(
    `\n完成：处理 ${days.length} 份 DIGEST，写入 ${written.length} 刊，跳过空刊 ${skipped.length}。${opts.dryRun ? '（dry-run，未写盘）' : ''}`,
  );
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
