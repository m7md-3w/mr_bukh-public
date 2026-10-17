//  Usage:
//    npx ts-node <filename>
//  Example:
//    npx ts-node generate-data.ts <input-csv> <output-ts> <listName>

// Note:
//  <input-csv> will be set to absolute path
//  <output-ts> will output under the data folder (This folder)
//
//


import { fileURLToPath } from 'url';
import * as path from 'path';
import * as fs from 'fs';
import process from 'process';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
// Check if we have both required parameters
if (args.length < 3) {
  console.error("❌ Error: Missing required parameters!");
  console.error("Usage: npx ts-node generate-data.ts <input-csv> <output-ts> <listName>\nNote: Inputs are from CSVs folder, outputs will be here.");
  process.exit(1); // Stops the script and exits with an error code
}

const inputCsv: string = args[0];
const outputTs: string = args[1].endsWith('.ts') ? args[1] : args[1] + '.ts';
const listName: string = args[2]
console.log(`Processing ${inputCsv} -> ${outputTs}`);

/** Robust CSV parser handling quotes, commas, and embedded newlines. */
function parseCSV(content: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], field = '', inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const [c, next] = [content[i], content[i + 1]];
    if (inQuotes) {
      if (c === '"' && next === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else {
      if (c === '"') inQuotes = true;
      else if (c === ',') { row.push(field.trim()); field = ''; }
      else if (c === '\n') {
        row.push(field.trim()); rows.push(row);
        row = []; field = '';
      } else if (c !== '\r') field += c;
    }
  }
  if (field || row.length) { row.push(field.trim()); rows.push(row); }
  return rows.filter(r => r.some(Boolean));
}

function generateTsFromCsv(csvPath: string, outPath: string, name = 'csvData'): void {
  try {
    const [headers, ...rows] = parseCSV(fs.readFileSync(csvPath, 'utf-8'));
    if (!headers || !rows.length) return console.warn("CSV is empty or missing headers.");

    const data = rows.map(vals => 
      Object.fromEntries(headers.map((h, i) => {
        let v: any = vals[i] ?? "";
        if (!isNaN(Number(v)) && v !== "") v = Number(v);
        else if (v.toLowerCase() === 'true') v = true;
        else if (v.toLowerCase() === 'false') v = false;
        return [h, v];
      }))
    );

    const typeName = name.charAt(0).toUpperCase() + name.slice(1);
    const tsContent = `// AUTO-GENERATED - DO NOT EDIT\nexport const ${name} = ${JSON.stringify(data, null, 2)} as const;\n\nexport type ${typeName}Item = typeof ${name}[number];\n`;

    fs.writeFileSync(outPath, tsContent, 'utf-8');
    console.log(`Successfully generated TypeScript file at: ${outPath}`);
  } catch (error) {
    console.error("Error generating TS file from CSV:", error);
  }
}

// Example usage
const baseDir = path.dirname(fileURLToPath(import.meta.url));
generateTsFromCsv(
  path.join(baseDir, inputCsv),
  path.join(baseDir, outputTs),
  listName
);