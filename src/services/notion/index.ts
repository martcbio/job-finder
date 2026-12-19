export { buildNotionProperties, descriptionToBlocks } from "./builders";
export { createNotionClient, type ResilientNotionClient } from "./client";
export { insertJob, trashJob, updateJobStatus } from "./mutations";
export {
  checkRecentApplication,
  queryAppliedCompanies,
  queryJobsByStatus,
  queryJobsByStatusAndCompany,
  queryJobsScrapedBefore,
  queryJobsWithApplicationDateNotStatus,
  queryRecentJobsByStatus,
} from "./queries";
