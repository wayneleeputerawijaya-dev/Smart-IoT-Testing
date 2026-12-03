const fs = require("fs");
const path = require("path");
const { ethers } = require("ethers");

const DEFAULT_HARDHAT_MNEMONIC =
  "test test test test test test test test test test test junk";

function loadContractInfo() {
  const infoPath = path.join(__dirname, "..", "config", "contractInfo.json");
  return JSON.parse(fs.readFileSync(infoPath, "utf8"));
}

function loadAbi(abiJsonPath) {
  const resolvedPath = path.join(__dirname, "..", abiJsonPath);
  const artifact = JSON.parse(fs.readFileSync(resolvedPath, "utf8"));
  return artifact.abi;
}

function getAirQualityContract() {
  const info = loadContractInfo();
  const address = info.address;
  const abiPath =
    info.abiPath || "artifacts/contracts/AirQualityData.sol/AirQualityData.json";
  const networkUrl = info.networkUrl || "http://127.0.0.1:8545";

  const abi = loadAbi(abiPath);
  const provider = new ethers.providers.JsonRpcProvider(networkUrl);
  const wallet = ethers.Wallet.fromMnemonic(DEFAULT_HARDHAT_MNEMONIC).connect(
    provider
  );

  const contract = new ethers.Contract(address, abi, wallet);
  return { contract, provider, wallet };
}

module.exports = {
  getAirQualityContract,
  getEnergyContract: getAirQualityContract, // alias agar tetap kompatibel jika ada file yang memanggil nama lama
};