// ALL THANKS AND GLORY TO THE AND my ONLY GOD AND LORD JESUS CHRIST ALONE
// BY GOD'S GRACE ALONE

const secp = require("ethereum-cryptography/secp256k1")
const {toHex, utf8ToBytes} = require("ethereum-cryptography/utils")
const {keccak256} = require("ethereum-cryptography/keccak")

const privateKey = toHex(secp.secp256k1.utils.randomPrivateKey())

const corrPublicKey = secp.secp256k1.getPublicKey(privateKey)

const corrWalletAddress = toHex(keccak256(corrPublicKey.slice(1)).slice(-20))

const fixedPrivateKeys = [
    "fdd03569a9b1e4ca5d29b8f6423eff51a5f5d0c83f7a01711ec64aa9adb5c227",
    "de8552ef97a2590589b5f1c0447012ed75509ec11bfaf5000da82884d752e0ae",
    "8840f7e461906401214bbe9dd4b104e2b0db72978c3124b3ab8eba7ce47b61ae"

]

const fixedCorrPublicKeys = [
    "02bd294dd570936ec4632085292bdf9fb911a8ce4e9b78bff5061b990087b11d3a",
    "03550f48100e1193368b3d906fef6728df3c3fb427863a964861c54905e71c58e5",
    "02717247c9c5ed4ec48a24ca694e0444cf5ee1631d53f85b2df25f0980f8d34e51"
]

console.log("Gracious private key: ",privateKey)
console.log("Gracious corresponding wallet address ", corrWalletAddress)

// const { keccak256 } = require("ethereum-cryptography/keccak");
// const { utf8ToBytes } = require("ethereum-cryptography/utils");

// function hashMessage(message) {
//     const bytesMessage = utf8ToBytes(message);
//     const hashedMessage = keccak256(bytesMessage);
//     // hashedMessage = toHex(hashedMessage);
//     return hashedMessage
// }

console.log(keccak256(utf8ToBytes()))