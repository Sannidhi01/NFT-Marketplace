import { ethers } from "ethers";
import Marketplace from "../Marketplace.json";

const CONTRACT_ADDRESS = "PASTE_YOUR_CONTRACT_ADDRESS";

export const getContract = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    return new ethers.Contract(CONTRACT_ADDRESS, Marketplace.abi, signer);
};