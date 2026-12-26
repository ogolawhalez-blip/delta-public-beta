/**
 * Public reference boundary: this release intentionally publishes links only.
 * There is no runtime grant input, environment switch or provider fetch.
 */
export const links = Object.freeze([
  {title:"ECB exchange-rate statistics",href:"https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"},
  {title:"US Treasury yield data",href:"https://home.treasury.gov/resource-center/data-chart-center/interest-rates"},
  {title:"SEC company and fund filings",href:"https://www.sec.gov/edgar/search/"},
  {title:"World Bank economic indicators",href:"https://data.worldbank.org/"},
]);
const symbols = new Set(["EUR/USD","USD/JPY","USD/NGN","BTC/USD","ETH/USD","USDT/USD","USDC/USD","US2Y","US10Y","HENRY-HUB","NG-GDP-GROWTH"]);
export function publicReferenceResponse(url:string) {
 const q = new URL(url).searchParams;
 const key = q.get("symbol");
 for (const k of q.keys()) if(k!=="symbol")return {status:400,body:{status:"unsupported",value:null}};
 if(key===null)return {status:200,body:{status:"research_links_only",quotesAvailable:false,links}};
 if(q.getAll("symbol").length!==1 || !symbols.has(key))return {status:400,body:{status:"unsupported",value:null}};
 return {status:503,body:{symbol:key,status:"unavailable",value:null,executionEligible:false}};
}
