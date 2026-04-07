import { AbortError } from 'p-retry';

const debug = false

const retryMultiplier = 1000;

class fetcher {
  constructor({ apiKey, apiUrl }) {
    this.apiKey = apiKey;
    this.apiUrl = apiUrl;
  }

  async FetchPatients(options) {
    if (debug) console.log('Fetching data with options:', options, this);
    const { page, limit } = options;
    const url = `${this.apiUrl}/patients?page=${page}&limit=${limit}`;
    const headers = {
      'Content-Type': 'application/json',
      'x-api-key': `${this.apiKey}`,
      ...options.headers,
    };
    const response = await fetch(url, { ...options, headers });
    const payload = await response.json();
    const { data, pagination } = payload

    return { ...payload, status: response.status }
  }

  async FetchAllPatients(options) {
    const { retryStates, retryDelay, maxRetries } = options;
    const fetchOptions = {
      page: 1,
      limit: 5,
      ...options
    }

    const allData = [];
    var retries = 0

    const triggerRetry = async (delay, reason) => {
      retries++;
      const retryDelay = (delay * retries) * retryMultiplier;
      if (retries < maxRetries) {
        if (debug) console.warn(`Retrying attempt ${retries} after ${retryDelay}ms becasue of ${reason} `);

        await new Promise(resolve => setTimeout(resolve, retryDelay));
      } else {
        console.error(`Max retries reached. Aborting.`);
        throw new AbortError(new AbortError("max retries reached")); // Abort retries after max attempts
      }
    }

    while (true) {
      try {
        const fetchResult = await this.FetchPatients(fetchOptions);

        const { status } = fetchResult;

        if (status >= 200 && status < 300) {
          if (!fetchResult.data || !fetchResult.pagination) {
            // invalid payload, retry the request
            triggerRetry(retryDelay, 'Invalid response format');
            continue;
          }

          const {data, pagination} = fetchResult;
          retries = 0; // Reset retries on success
          if (Array.isArray(data)) {
            allData.push(...data);
          }
          if (pagination.hasNext) {
            fetchOptions.page = fetchOptions.page + 1;
            continue;
          } else {
            return allData
          }
        }



        if (status == 429) {
          var retryAfter = parseInt(fetchResult.retryAfter);
          if (isNaN(retryAfter)) retryAfter = retryDelay; // Default to retryDelay if retryAfter is not provided or invalid

          await triggerRetry(retryAfter, 'Rate limit exceeded'); // Exponential backoff for 429 errors

          continue; // Retry the request
        }

        else if (retryStates.includes(status)) {
          await triggerRetry(retryDelay, `Retryable status code: ${status}`);
          continue;
        }

        else {
          throw new AbortError(`Non-retryable status code: ${status}`); // Non-retryable error, will be caught by the catch block
        }

      } catch (err) {
        console.error(`Unrecoverable error occurred: ${err.message}`, err);
        throw new AbortError(err); // Abort retries for non-retryable errors
      };
    }
  }
}

export default fetcher

