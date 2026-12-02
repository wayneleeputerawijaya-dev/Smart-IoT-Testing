const hre = require("hardhat");

async function main() {
  const AirQualityData = await hre.ethers.getContractFactory("AirQualityData");
  const airQualityData = await AirQualityData.deploy();

  // ethers v6
  await airQualityData.waitForDeployment();
  const addr = await airQualityData.getAddress();

  console.log("✅ AirQualityData deployed to:", addr);
}

main().catch((error) => {
  console.error("❌ Deploy failed:", error);
  process.exitCode = 1;
});