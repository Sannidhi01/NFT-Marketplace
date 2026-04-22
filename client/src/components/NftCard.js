import { ethers } from "ethers";

export default function NFTCard({ nft, buyNFT }) {
    return (
        <div className="glass-panel" style={{ 
            padding: "20px", 
            display: "flex", 
            flexDirection: "column", 
            gap: "15px",
            transition: "all 0.3s ease"
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 40px rgba(121, 40, 202, 0.4)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.3)'; }}
        >
            <div style={{ 
                background: "linear-gradient(45deg, #1a1a2e, #16213e)", 
                height: "200px", 
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid var(--glass-border)",
                overflow: "hidden"
            }}>
                {nft.tokenURI.startsWith('http') ? (
                    <img src={nft.tokenURI} alt={`NFT ${nft.tokenId}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem", wordBreak: "break-all", padding: "10px", textAlign: "center" }}>
                        {nft.tokenURI}
                    </span>
                )}
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ fontSize: "1.2rem", fontWeight: "600" }}>Token #{nft.tokenId.toString()}</h3>
                <div style={{ background: "rgba(255,0,128,0.1)", color: "#ff0080", padding: "4px 8px", borderRadius: "4px", fontSize: "0.9rem", fontWeight: "700" }}>
                    {ethers.formatEther(nft.price)} ETH
                </div>
            </div>

            {nft.forSale ? (
                <button onClick={() => buyNFT(nft.tokenId, nft.price)} style={{ width: "100%", marginTop: "10px" }}>
                    Purchase NFT
                </button>
            ) : (
                <div style={{ 
                    width: "100%", 
                    padding: "12px", 
                    textAlign: "center", 
                    background: "rgba(255,255,255,0.05)", 
                    borderRadius: "8px", 
                    color: "var(--text-secondary)",
                    marginTop: "10px"
                }}>
                    Not For Sale
                </div>
            )}
        </div>
    );
}
