import tcMapping from "./mapping.js";

export async function logTcId(page, tcName) {
  const tcId = tcMapping[tcName];

  if (!tcId) {
    console.log(`No TC ID found for: ${tcName}`);
    return;
  }

  await page.setCustomTags("ID", tcId);
}