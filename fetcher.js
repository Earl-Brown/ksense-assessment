import pRetry, { AbortError } from 'p-retry';

const HttpError = (status) => {
  const error = new Error(`Http error with status ${status}`);
  error.name = 'HttpError';
  error.status = status;
  return error;
}

class fetcher {
  constructor({ apiKey, apiUrl }) {
    this.apiKey = apiKey;
    this.apiUrl = apiUrl;
  }

  async FetchPatients(options) {
    console.log('Fetching data with options:', options, this);
    const { page, limit } = options;
    const url = `${this.apiUrl}/patients?page=${page}&limit=${limit}`;
    const headers = {
      'Content-Type': 'application/json',
      'x-api-key': `${this.apiKey}`,
      ...options.headers,
    };
    const response = await fetch(url, { ...options, headers });
    console.log('Received response with status:', response.status, await response.clone().json());
    const { data, pagination } = await response.json();
    return {
      data,
      pagination,
      status: response.status
    };
  }

  async FetchAllPatients(options) {
    const { retryStates, retryDelay, maxRetries } = options;
    const fetchOptions = {
      page: 1,
      limit: 5
    }

    const allData = [];
    var retries = 0

    var active = true
    while (active) {
      try {
        const { data, pagination, status } = await this.FetchPatients(fetchOptions);
        if (status >= 200 && status < 300) {
          retries = 0; // Reset retries on success
        } else if (retryStates.includes(status)) {
          retries++;
          if (retries < maxRetries) {
            console.warn(`Received status ${status}. Retrying attempt ${retries} after ${retryDelay}ms...`);
            await new Promise(resolve => setTimeout(resolve, retryDelay));
            continue; // Retry the request
          } else {
            console.error(`Max retries reached for status ${status}. Aborting.`);
            throw new AbortError(new HttpError(status)); // Abort retries after max attempts
          }
        }

        allData.push(...data);
        if (pagination.hasNext) {
          fetchOptions.page = fetchOptions.page + 1;
        }
        active = pagination.hasNext

      } catch (err) {
        console.error(`Unrecoverable error with status ${err.status}.`);
        throw new AbortError(err); // Abort retries for non-retryable errors
      };
    }
  }
}

export default fetcher

