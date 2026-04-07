import config from "./config.js"
import Fetcher from "./fetcher.js"
import { SummarizeRisksForPatients } from "./calculator.ts"

const main = async () => {
  const fetcher = new Fetcher({
    apiKey: config.API_KEY,
    apiUrl: config.API_URL
  });

  try {
    const patients = await fetcher.FetchAllPatients({
      retryStates: [500, 502, 503, 504],
      retryDelay: 1,
      maxRetries: 10,
      limit: 10

    });
    console.log('\n\n\n\nfetched:', JSON.stringify(patients, null, 2), " \n\n\n\n");

    const summary = SummarizeRisksForPatients(patients);
    console.log('Risk Summary:', JSON.stringify(summary, null, 2));
    return summary;


  } catch (error) {
    console.error('Error fetching patients:', error);
  }
}

await main()