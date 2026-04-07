import config from "../config.js";
import {assert, expect} from 'chai'

export default async function runTests()  {
  console.log('Running Configuration tests', config)

  assert(config, 'Config should be defined')
  assert(config.API_KEY, 'API_KEY should be defined in config')
  assert(config.API_URL, 'API_URL should be defined in config')
}

export { runTests};