import { useState } from "react";

export default function MintForm({ mintNFT }) {
    const [uri, setUri] = useState("");
    const [price, setPrice] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleMint = async () => {
        try {
            setError("");
            if (!uri || !price || isNaN(price)) {
                setError("Please enter a valid URI and Price.");
                return;
            }
            setLoading(true);
            await mintNFT(uri, price);
            setUri("");
            setPrice("");
        } catch (err) {
            console.error("Minting failed", err);
            setError("Mint transaction failed. Check console or MetaMask.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel" style={{ padding: "30px", marginBottom: "40px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
            <h2 style={{ marginBottom: "10px" }}>Create New NFT</h2>
            {error && <p style={{ color: "#ff4444", fontSize: "0.9rem" }}>{error}</p>}
            <div style={{ display: "flex", gap: "15px", width: "100%", maxWidth: "600px" }}>
                <input 
                    style={{ flex: 2 }}
                    placeholder="Metadata URI (e.g. ipfs://...)" 
                    value={uri}
                    onChange={(e) => setUri(e.target.value)} 
                />
                <input 
                    style={{ flex: 1 }}
                    placeholder="Price (ETH)" 
                    value={price}
                    onChange={(e) => setPrice(e.target.value)} 
                />
                <button onClick={handleMint} disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
                    {loading ? "Minting..." : "Mint NFT"}
                </button>
            </div>
        </div>
    );
}