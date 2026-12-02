const hre = require("hardhat");

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const AirQualityData = await hre.ethers.getContractAt("AirQualityData", contractAddress);

  const deviceId = "sensor-001";
  const dataHash = hre.ethers.id("sample-air-quality-data");

  const tx = await AirQualityData.storeData(deviceId, dataHash);
  console.log("tx sent:", tx.hash);

  await tx.wait();
  console.log("tx mined");

  const count = await AirQualityData.getCount();
  console.log("count:", count.toString());

  const record0 = await AirQualityData.getRecord(0);
  console.log("record[0]:", record0);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});