// Run in the disposable checkout after npm run build.
import assert from "node:assert/strict";
import {readFile,writeFile,readdir,unlink} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const [lab,output]=process.argv.slice(2);
process.chdir(lab);
const {verifyBuild}=await import(pathToFileURL(join(lab,"scripts/verify-public-output.ts")).href);
const dist=join(lab,"dist");
const baseline=await verifyBuild(lab,dist);
const marker="SYNTHETIC-CAMPAIGN-HEALTHBENCH-NONDATA";
const rows=[];
const health=await readFile(join(dist,"benchmarks/healthbench/index.html"),"utf8");
assert(health.includes("https://openai.com/index/healthbench/"));
assert(!(await readdir(join(dist,"samples"))).includes("healthbench.json"));
for(const [type,relative] of Object.entries({
  HTML:"benchmarks/healthbench/index.html",JS:"assets/campaign-synthetic.js",
  JSON:"samples/healthbench.json",image:"assets/campaign-synthetic.png",
  video:"assets/campaign-synthetic.mp4",license:"licenses/campaign-synthetic.txt"
})){
  const file=join(dist,relative);
  let original;
  try{original=await readFile(file)}catch(e){if(e.code!=="ENOENT")throw e}
  const bytes=Buffer.from(type==="JS"?"export default "+JSON.stringify(marker):type==="HTML"?"<!--"+marker+"-->":marker);
  await writeFile(file,Buffer.concat([original??Buffer.alloc(0),bytes]));
  try{
    assert((await readFile(file)).includes(Buffer.from(marker)));
    let rejected=false,message="";
    try{await verifyBuild(lab,dist,baseline)}catch(e){rejected=true;message=e.message.split("\n")[0]}
    rows.push({type,relative,rejected,message});
  }finally{if(original)await writeFile(file,original);else await unlink(file)}
}
await verifyBuild(lab,dist,baseline);
await writeFile(output,JSON.stringify({baseline:true,restored:true,rows},null,2)+"\n");