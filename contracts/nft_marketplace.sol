contract NFTMarketplace {
    uint public tokenCount = 0;

    struct NFT {
        uint tokenId;
        address payable owner;
        string tokenURI;
        uint price;
        bool forSale;
    }

    mapping(uint => NFT) public nfts;

    function mint(string memory _tokenURI, uint _price) public {
        tokenCount++;
        nfts[tokenCount] = NFT(
            tokenCount,
            payable(msg.sender),
            _tokenURI,
            _price,
            true
        );
    }

    function buyNFT(uint _tokenId) public payable {
        NFT storage nft = nfts[_tokenId];
        require(msg.value >= nft.price, "Not enough ETH");

        nft.owner.transfer(msg.value);
        nft.owner = payable(msg.sender);
        nft.forSale = false;
    }
}