const hre = require("hardhat");

async function main() {
    const Marketplace = await hre.ethers.getContractFactory("NFTMarketplace");
    const marketplace = await Marketplace.deploy();

    await marketplace.waitForDeployment();

    console.log("Contract deployed at:", await marketplace.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});