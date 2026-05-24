const hre = require("hardhat");

async function main() {

  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying with:", deployer.address);

  // =========================
  // DEPLOY MOCK USDT
  // =========================

  const MockUSDT = await hre.ethers.getContractFactory("MockUSDT");

  const usdt = await MockUSDT.deploy();

  await usdt.waitForDeployment();

  const usdtAddress = await usdt.getAddress();

  console.log("USDT deployed:", usdtAddress);

  // =========================
  // DEPLOY STAKING
  // =========================

  const owner = deployer.address;

  const FixedAPYStaking = await hre.ethers.getContractFactory("FixedAPYStaking");

  const staking = await FixedAPYStaking.deploy(
    usdtAddress,
    owner
  );

  await staking.waitForDeployment();

  const stakingAddress = await staking.getAddress();

  console.log("Staking deployed:", stakingAddress);

  console.log("Deployment completed 🚀");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});