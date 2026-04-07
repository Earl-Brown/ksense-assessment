import process from "node:process";
import { runTests as testConfig } from "./config.ts";
import { runTests as testCalculator } from "./calculator.ts";
import { runTests as testFetcher } from "./fetcher.ts";

const args = process.argv.slice(3);
console.log(args)

const shouldIRun = testname => {
  if (args.length === 0) return true; // Run all tests if no specific test is mentioned
  return args.includes(testname);
}

async function runAllTests() {
  try {
    if (shouldIRun('config')) await testConfig();
    if (shouldIRun('calculator')) await testCalculator();
    if (shouldIRun('fetcher')) await testFetcher();

    console.log('All tests completed successfully.');
  } catch (err) {
    console.error('Error running tests:', err);
  }
}

runAllTests();