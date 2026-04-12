const hre = require("hardhat");

async function main() {
    const NFTMarketplace = await hre.ethers.getContractFactory("NFTMarketplace");
    const marketplace = await NFTMarketplace.deploy();
    await marketplace.deployed();

    console.log("Deployed to:", marketplace.address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});