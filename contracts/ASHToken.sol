// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title ASH Token
 * @notice From Dust to ASHES - Turn worthless tokens into ASH
 * @dev ERC20 with burn tax, reflection, and anti-whale features
 */
contract ASHToken is ERC20, ERC20Burnable, Ownable, ReentrancyGuard {
    
    // Token Configuration
    uint256 public constant TOTAL_SUPPLY = 1_000_000_000 * 10**18; // 1 billion tokens
    uint256 public constant BURN_TAX = 5;      // 5% burn on transfer
    uint256 public constant REFLECTION_TAX = 2; // 2% reflection to holders
    uint256 public constant MAX_WALLET_PERCENT = 200; // 2% max wallet
    uint256 public constant MAX_TX_PERCENT = 100;    // 1% max tx
    
    // Addresses
    address public constant DEAD_ADDRESS = 0x000000000000000000000000000000000000dEaD;
    address public marketingWallet;
    
    // Tracking
    mapping(address => bool) public isExcludedFromFees;
    mapping(address => uint256) public lastClaimTime;
    
    // Anti-whale
    uint256 public maxWalletAmount;
    uint256 public maxTransactionAmount;
    
    // Events
    event DustSwapped(address indexed user, address indexed token, uint256 ashReceived);
    event TokensBurned(address indexed burner, uint256 amount);
    event ReflectionClaimed(address indexed holder, uint256 amount);
    
    constructor(address _initialOwner, address _marketingWallet) 
        ERC20("ASH", "ASH") 
        Ownable(_initialOwner)
    {
        marketingWallet = _marketingWallet;
        
        // Set limits
        maxWalletAmount = TOTAL_SUPPLY * MAX_WALLET_PERCENT / 10000;
        maxTransactionAmount = TOTAL_SUPPLY * MAX_TX_PERCENT / 10000;
        
        // Exclude contracts from fees
        isExcludedFromFees[address(this)] = true;
        isExcludedFromFees[_initialOwner] = true;
        isExcludedFromFees[DEAD_ADDRESS] = true;
        
        // Mint total supply to owner
        _mint(_initialOwner, TOTAL_SUPPLY);
    }
    
    /**
     * @notice Transfer with burn tax and reflection
     */
    function _transfer(address sender, address recipient, uint256 amount) internal override {
        require(amount > 0, "Transfer amount must be greater than 0");
        
        // Check max transaction limit (except for excluded addresses)
        if (!isExcludedFromFees[sender] && !isExcludedFromFees[recipient]) {
            require(amount <= maxTransactionAmount, "Amount exceeds max transaction limit");
        }
        
        // Check max wallet limit for recipients
        if (!isExcludedFromFees[recipient] && recipient != DEAD_ADDRESS) {
            uint256 recipientBalance = balanceOf(recipient);
            require(recipientBalance + amount <= maxWalletAmount, "Recipient exceeds max wallet limit");
        }
        
        // Calculate fees
        uint256 burnAmount = (amount * BURN_TAX) / 100;
        uint256 reflectionAmount = (amount * REFLECTION_TAX) / 100;
        uint256 marketingAmount = (amount * 1) / 100; // 1% to marketing
        uint256 netAmount = amount - burnAmount - reflectionAmount - marketingAmount;
        
        // Process fees
        if (burnAmount > 0) {
            super._transfer(sender, DEAD_ADDRESS, burnAmount);
            emit TokensBurned(sender, burnAmount);
        }
        
        if (reflectionAmount > 0) {
            // Reflection is simplified - in production would track per-holder dividends
            super._transfer(sender, address(this), reflectionAmount);
        }
        
        if (marketingAmount > 0) {
            super._transfer(sender, marketingWallet, marketingAmount);
        }
        
        // Transfer net amount
        super._transfer(sender, recipient, netAmount);
    }
    
    /**
     * @notice Swap dust tokens for ASH
     * @dev Users can exchange worthless tokens - simplified for demo
     */
    function swapDustForASH(address dustToken, uint256 dustAmount) external nonReentrant {
        require(dustAmount > 0, "Amount must be greater than 0");
        
        // In production: verify dust token value < $0.01 via oracle
        // For demo: accept any token and mint ASH
        
        // Burn the dust tokens (in production: send to dead address)
        IERC20(dustToken).transferFrom(msg.sender, DEAD_ADDRESS, dustAmount);
        
        // Mint ASH to sender (1:1 ratio for demo, production would have dynamic rate)
        uint256 ashToReceive = dustAmount; // Simplified 1:1
        _mint(msg.sender, ashToReceive);
        
        emit DustSwapped(msg.sender, dustToken, ashToReceive);
    }
    
    /**
     * @notice Claim reflection rewards
     */
    function claimReflection() external nonReentrant {
        // In production: calculate unclaimed reflection based on time held
        // Simplified: just mark as claimed
        lastClaimTime[msg.sender] = block.timestamp;
        emit ReflectionClaimed(msg.sender, 0);
    }
    
    /**
     * @notice Set marketing wallet
     */
    function setMarketingWallet(address _wallet) external onlyOwner {
        require(_wallet != address(0), "Invalid wallet address");
        marketingWallet = _wallet;
    }
    
    /**
     * @notice Exclude/include address from fees
     */
    function setExcludedFromFees(address account, bool excluded) external onlyOwner {
        isExcludedFromFees[account] = excluded;
    }
    
    /**
     * @notice Update anti-whale limits
     */
    function updateLimits(uint256 newMaxWallet, uint256 newMaxTx) external onlyOwner {
        require(newMaxWallet <= TOTAL_SUPPLY, "Max wallet too high");
        require(newMaxTx <= TOTAL_SUPPLY, "Max tx too high");
        maxWalletAmount = newMaxWallet;
        maxTransactionAmount = newMaxTx;
    }
}

// Interface for dust token transfers
interface IERC20 {
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
}
