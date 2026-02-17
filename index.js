const express = require("express");
const { Ollama } = require("ollama");
const cors = require("cors");
const { characters } = require("./chrprompts");
const mongoose = require('mongoose');
const { createChar, getchars, findchars } = require("./dbhelpers");

const PORT = 5000;
const app = express();
const ollama = new Ollama();

app.use(express.json());
app.use(cors());

async function dbconnect(){
    await mongoose.connect("mongodb://localhost:27017/ai-bot");
    console.log("db connected");
}

dbconnect()

app.post("/createresponse", async (req, res) => {
  const { currPrompt, chrname } = req.body;
  const AIresponse = await callChat(currPrompt, chrname);
  return res.json({
    msg: AIresponse,
  });
});

app.post("/customchr", async(req, res)=>{
    const {chr, prompt} = req.body
    await createChar(chr, prompt)
    return res.json({
        msg:"Created chr succesfully"
    })
})

app.get("/getchr", async(req, res)=>{
    // const allchar = await getchars()
    // return res.json({
    //     msg: allchar
    // })
    const systemprompt = findchars("698dfa24f464479a8a65841c");
    console.log(systemprompt);
})

async function callChat(userPrompt, chrname) {
  
  const response = await ollama.chat({
    model: "phi3:latest",
    messages: [
      {
        role: "system",
        content: characters[chrname],
      },
      { role: "user", content: userPrompt },
    ],
  });
  console.log(response.message.content);
  return response;
}
app.listen(PORT, () => {
  console.log("connected to PORT ", PORT);
});
