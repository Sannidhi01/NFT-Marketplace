import NFTCard from "../components/NftCard";

export default function Marketplace({ nfts, buyNFT }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
            {nfts.map((nft, i) => (
                <NFTCard key={i} nft={nft} buyNFT={buyNFT} />
            ))}
        </div>
    );
}