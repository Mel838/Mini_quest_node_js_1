#!/usr/bin/env node

// Add a shebang line at the top of your main script to make it executable directly in Unix-like environments

import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import fs from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises'; // Using promise-based API
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import os from "node:os"

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rl = readline.createInterface({ input, output });

async function askQuestion() {
  try {
    // Set default values using your original constant names
    const data = {
        name: __dirname.split('/').pop() || 'my-package', // Get folder name or fallback
        version: "1.0.0",
        description: "",
        entryPoint: "index.js",
        testCommand: "jest",
        gitRepository: "",
        keywords: "",
        author: os.userInfo().username || 'Unknown',
        liscence: "ISC",
        confirm: "yes"
    };

    // Ask questions and use defaults if empty response
    const nameInput = await rl.question(`Package Name (${data.name}): `);
    data.name = nameInput.trim() || data.name;

    const versionInput = await rl.question(`Version (${data.version}): `);
    data.version = versionInput.trim() || data.version;

    const descInput = await rl.question(`Description (${data.description || ""}): `);
    data.description = descInput.trim() || data.description;

    const entryInput = await rl.question(`Entry point (${data.entryPoint}): `);
    data.entryPoint = entryInput.trim() || data.entryPoint;

    const testInput = await rl.question(`Test command (${data.testCommand}): `);
    data.testCommand = testInput.trim() || data.testCommand;

    const gitInput = await rl.question(`Git repository (${data.gitRepository || ""}): `);
    data.gitRepository = gitInput.trim() || data.gitRepository;

    const keywordsInput = await rl.question(`Keywords (${data.keywords || ""}): `);
    data.keywords = keywordsInput.trim() || data.keywords;

    const authorInput = await rl.question(`Author (${data.author}): `);
    data.author = authorInput.trim() || data.author;

    const licenseInput = await rl.question(`Liscence (${data.liscence}): `);
    data.liscence = licenseInput.trim() || data.liscence;

    // Create proper package.json structure
    const packageJson = {
      "name": data.name,
      "version": data.version,
      "description": data.description,
      "entry point": data.entryPoint,
      "scripts": {
        "test": data.testCommand
      },
      "repository": data.gitRepository,
      "keywords": data.keywords ? data.keywords.split(',').map(k => k.trim()) : [],
      "author": data.author,
      "license": data.license
    };

    const dataUpdate = JSON.stringify(packageJson, null, 2);

    console.log(dataUpdate);
    const fileName = 'Package.json';

    const confirmInfo = await rl.question(`Is this Okay? (${data.confirm}): `);
    if (confirmInfo.toLowerCase() === 'yes' || confirmInfo === '') {
      await writeFile(fileName, dataUpdate); 
      console.log(`Package.json successfully written to ${fileName}`); 
    } else {
      console.log("Aborted by user.");
    }
  } catch (error) {
    console.error('Error:', error);
  } finally {
    rl.close(); // Always close the interface
  }
}

askQuestion()