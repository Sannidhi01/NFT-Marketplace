import { useState } from "react";

export default function MintForm({ mintNFT }) {
    const [uri, setUri] = useState("");
    const [price, setPrice] = useState("");

    return (
        <div>
            <input placeholder="Metadata URI" onChange={(e) => setUri(e.target.value)} />
            <input placeholder="Price (ETH)" onChange={(e) => setPrice(e.target.value)} />
            <button onClick={() => mintNFT(uri, price)}>Mint</button>
        </div>
    );
}