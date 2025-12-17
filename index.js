const express = require("express");
const app = express();
const cors = require("cors");
const port = 3042;
const secp = require("ethereum-cryptography/secp256k1")
const {toHex} = require("ethereum-cryptography/utils")

app.use(cors());
app.use(express.json());



const balances = {
    "02bd294dd570936ec4632085292bdf9fb911a8ce4e9b78bff5061b990087b11d3a" : 100,
    "03550f48100e1193368b3d906fef6728df3c3fb427863a964861c54905e71c58e5": 50,
    "02717247c9c5ed4ec48a24ca694e0444cf5ee1631d53f85b2df25f0980f8d34e51" : 75,
}

app.get("/balance/:address", (req, res) => {
  const { address } = req.params;
  const balance = balances[address] || 0;
  res.send({ balance });
});

app.post("/send", (req, res) => {
  const { sender, recipient, amount } = req.body;

  const publicKeySender = toHex(secp.secp256k1.getPublicKey(sender));


  setInitialBalance(publicKeySender);
  setInitialBalance(recipient);


  if (balances[publicKeySender] < amount) {
    res.status(400).send({ message: "Not enough funds!" });
  } else {
    balances[publicKeySender] -= amount;
    balances[recipient] += amount;
    res.send({ balance: balances[publicKeySender] });
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}!`);
});

function setInitialBalance(address) {
  if (!balances[address]) {
    balances[address] = 0;
  }
}
