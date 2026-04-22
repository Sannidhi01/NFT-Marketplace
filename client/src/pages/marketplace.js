import NFTCard from "../components/NftCard";

export default function Marketplace({ nfts, buyNFT }) {
    return (
        <div style={{ paddingBottom: "60px" }}>
            <h2 style={{ marginBottom: "20px", fontSize: "2rem", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "var(--accent-color)" }}>●</span> Available NFTs
            </h2>
            {nfts.length === 0 ? (
                <p style={{ color: "var(--text-secondary)" }}>No NFTs minted yet. Be the first!</p>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "30px" }}>
                    {nfts.map((nft, i) => (
                        <NFTCard key={i} nft={nft} buyNFT={buyNFT} />
                    ))}
                </div>
            )}
        </div>
    );
}