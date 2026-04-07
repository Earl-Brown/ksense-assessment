import Fetcher from "../fetcher.js";
import Configuration from "../config.js";
import { assert } from "chai";

export default async function runTests() {
  console.log('Running Fetch tests')

  const fetcher = new Fetcher(
    {
      apiKey: Configuration.API_KEY,
      apiUrl: Configuration.API_URL
    }
  );

  console.log('\n\n\nTesting FetchPatients...\n\n\n');

  await fetcher.FetchPatients({ page: 1, limit: 5 }).then(data => {
    assert(Array.isArray(data.data), 'Data should be an array');
    assert(data.data.length > 0, 'Data array should not be empty');
  }).catch(err => {
    console.error('Fetch test failed:', err);
  });


  console.log('\n\n\nTesting FetchAllPatients with retry logic...\n\n\n');
  await fetcher.FetchAllPatients({
    retryStates: [500, 501, 502, 503, 504],
    retryDelay: 3,
    maxRetries: 8 }
  )
    .then((data: any): void => {
      console.log('FetchAllPatients returned data:', data.length);
      assert(Array.isArray(data), 'Data should be an array');
      assert(data.length > 0, 'Data array should not be empty');
    }).catch(err => {
      console.error('FetchAllPatients test failed:', err);
    });
};

export { runTests }