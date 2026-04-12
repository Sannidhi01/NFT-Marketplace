export default function Navbar({ account }) {
    return (
        <div style={{ padding: "10px", borderBottom: "1px solid black" }}>
            <h2>NFT Marketplace</h2>
            <p>{account}</p>
        </div>
    );
}