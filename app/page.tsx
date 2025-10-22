import fs from 'node:fs/promises';
import path from 'node:path';

async function readRustSource(): Promise<string> {
  const filePath = path.join(process.cwd(), 'rust-hello', 'src', 'main.rs');
  try {
    return await fs.readFile(filePath, 'utf8');
  } catch (err) {
    return `// Failed to read Rust source at ${filePath}: ${(err as Error).message}`;
  }
}

export default async function Page() {
  const source = await readRustSource();
  return (
    <main style={{ padding: 24 }}>
      <h1>Rust Hello World</h1>
      <p>The Rust source code from <code>rust-hello/src/main.rs</code>:</p>
      <pre style={{ background: '#0b1021', color: '#e6e6e6', padding: 16, borderRadius: 8, overflowX: 'auto' }}>
        <code>{source}</code>
      </pre>
    </main>
  );
}
