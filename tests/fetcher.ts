import Fetcher from "../fetcher.js";
import Configuration from "../config.js";
import { assert } from "chai";

export default async function testFetch() {
  console.log('Running Fetch tests')

  const fetcher = new Fetcher(
    {
      apiKey: Configuration.API_KEY,
      apiUrl: Configuration.API_URL
    }

  );

  fetcher.FetchPatients({ page: 1, limit: 5 }).then(data => {
    assert(Array.isArray(data.data), 'Data should be an array');
    assert(data.data.length > 0, 'Data array should not be empty');
  }).catch(err => {
    console.error('Fetch test failed:', err);
  });

  fetcher.FetchAllPatients({
    retryStates: [500, 502, 503, 504],
    retryDelay: 1000,
    maxRetries: 3 }
  )
    .then((data: any): void => {
      assert(Array.isArray(data), 'Data should be an array');
      assert(data.length > 0, 'Data array should not be empty');
    }).catch(err => {
      console.error('FetchAllPatients test failed:', err);
    });
};