export default function Navbar({ account }) {
    return (
        <nav className="glass-panel" style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center", 
            padding: "20px 30px", 
            margin: "20px 0",
            position: "sticky",
            top: "20px",
            zIndex: 100
        }}>
            <h1 style={{ background: "linear-gradient(90deg, #7928ca, #ff0080)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontSize: "2rem" }}>
                Nexus Marketplace
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Connected</span>
                <div style={{ background: "rgba(255,255,255,0.1)", padding: "8px 16px", borderRadius: "20px", fontSize: "0.9rem", border: "1px solid var(--glass-border)" }}>
                    {account ? `${account.substring(0, 6)}...${account.substring(account.length - 4)}` : 'Not Connected'}
                </div>
            </div>
        </nav>
    );
}