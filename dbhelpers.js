const { chrModel } = require("./model");


async function createChar(chrname, chrprompt) {
  const curchar = {
    chr: chrname,
    prompt: chrprompt,
  };
  const createdChar = await chrModel.create(curchar);
  console.log(createdChar);
}

async function getchars(){
    const allchar = await chrModel.find({})
    return allchar
}

async function findchars(id){
  try{
  const currChr = await chrModel.findById(id)
  console.log(currChr)
  return currChr
  }catch(e){
    console.log(e);
  }
}
module.exports = {
  createChar,
  getchars,
  findchars
};
