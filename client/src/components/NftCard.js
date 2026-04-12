import { ethers } from "ethers";

export default function NFTCard({ nft, buyNFT }) {
    return (
        <div style={{ border: "1px solid black", padding: "10px" }}>
            <p>ID: {nft.tokenId.toString()}</p>
            <p>URI: {nft.tokenURI}</p>
            <p>Price: {ethers.formatEther(nft.price)} ETH</p>

            {nft.forSale && (
                <button onClick={() => buyNFT(nft.tokenId, nft.price)}>
                    Buy
                </button>
            )}
        </div>
    );
}
