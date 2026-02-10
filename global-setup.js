import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';
import logger from './lib/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function copyAllureHistory() {
  const projectRoot = __dirname;
  const sourceHistory = path.join(projectRoot, 'allure-report', 'history');
  const targetResultsDir = path.join(projectRoot, 'allure-results');
  const targetHistory = path.join(targetResultsDir, 'history');

  try {
    await fs.access(sourceHistory);
  } catch {
    return;
  }

  await fs.mkdir(targetResultsDir, { recursive: true });
  await fs.mkdir(targetHistory, { recursive: true });

  await fs.cp(sourceHistory, targetHistory, {
    recursive: true,
    force: true
  });
}

export default async function globalSetup(config) {
  const log = logger({ filename: import.meta.url });

  log.info('Starting test suite execution', {
    workers: config.workers,
    projects: config.projects?.map((p) => p.name) || [],
    baseURL: config.use?.baseURL || 'not set',
    timeout: config.timeout
  });

  try {
    await copyAllureHistory();
    log.info('Allure history copied successfully');
  } catch (error) {
    log.warn('Allure history copy skipped', {
      reason: error instanceof Error ? error.message : 'Unknown error'
    });
  }

  log.info('Global setup completed');
}
