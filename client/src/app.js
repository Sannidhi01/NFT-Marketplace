import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { getContract } from "./utils/contract";
import Navbar from "./components/Navbar";
import MintForm from "./components/MintForm";
import Marketplace from "./pages/Marketplace";

function App() {
    const [account, setAccount] = useState("");
    const [contract, setContract] = useState(null);
    const [nfts, setNFTs] = useState([]);

    const loadData = async () => {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        setAccount(await signer.getAddress());

        const contract = await getContract();
        setContract(contract);

        const count = await contract.tokenCount();
        let items = [];

        for (let i = 1; i <= count; i++) {
            const nft = await contract.nfts(i);
            items.push(nft);
        }

        setNFTs(items);
    };

    const mintNFT = async (uri, price) => {
        const tx = await contract.mint(uri, ethers.parseEther(price));
        await tx.wait();
        loadData();
    };

    const buyNFT = async (id, price) => {
        const tx = await contract.buyNFT(id, { value: price });
        await tx.wait();
        loadData();
    };

    useEffect(() => {
        const init = async () => {
            try {
                console.log("Starting app...");
                await loadData();
            } catch (err) {
                console.error("ERROR:", err);
            }
        };
        init();
    }, []);

    if (!contract) return <h2>Loading...</h2>;

    return (
        <div className="container">
            <Navbar account={account} />
            <MintForm mintNFT={mintNFT} />
            <Marketplace nfts={nfts} buyNFT={buyNFT} />
        </div>
    );
}

export default App;