const fs = require("fs");
const path = require("path");
const { ethers } = require("hardhat");

async function main() {
  const AirQualityData = await ethers.getContractFactory("AirQualityData");
  const contract = await AirQualityData.deploy();
  await contract.deployed();

  console.log("✅ AirQualityData deployed to:", contract.address);

  // Auto-write address & abiPath into config/contractInfo.json
  const cfgPath = path.join(__dirname, "..", "config", "contractInfo.json");
  const defaultCfg = {
    address: contract.address,
    abiPath: "artifacts/contracts/AirQualityData.sol/AirQualityData.json",
    networkUrl: "http://127.0.0.1:8545",
  };

  let cfg = defaultCfg;
  if (fs.existsSync(cfgPath)) {
    const existing = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
    cfg = {
      ...defaultCfg,
      ...existing,
      address: contract.address,
      abiPath:
        existing.abiPath ||
        "artifacts/contracts/AirQualityData.sol/AirQualityData.json",
      networkUrl: existing.networkUrl || "http://127.0.0.1:8545",
    };
  } else {
    fs.mkdirSync(path.dirname(cfgPath), { recursive: true });
  }

  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2));
  console.log("📝 Updated config/contractInfo.json");
}

main().catch((error) => {
  console.error("❌ Deploy failed:", error);
  process.exitCode = 1;
});