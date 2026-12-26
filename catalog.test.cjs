const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const sharp=require('sharp')
const chapters=vm.runInNewContext(fs.readFileSync('catalog.js','utf8')+';chapters')
const items=chapters.flatMap(g=>g.items.map(x=>({...x,era:g.era})))
const ids=new Map(items.map((x,i)=>[x.id,i]))
test('Each prerequisite exists and comes earlier within the era',()=>{
  assert.equal(ids.size,items.length)
  for(const [i,item] of items.entries()){
    for(const id of item.previous){
      const previous=items[ids.get(id)]
      assert.ok(previous,item.title+' missing '+id)
      if(previous.era===item.era)assert.ok(ids.get(id)<i,item.title+' before '+previous.title)
      else assert.ok(previous.era==='Classics'||item.era==='Upcoming')
    }
  }
})
test('Every poster and the banner have readable local files',async()=>{
  const files=new Set(fs.readdirSync('marvel-movies-poster'))
  for(const poster of new Set(items.map(x=>x.poster))){
    assert.ok(files.has(poster),poster)
    const {width,height}=await sharp('marvel-movies-poster/'+poster).metadata()
    assert.ok(width>0 && height>0)
  }
  await sharp('avengers.webp').metadata()
})
test('All collection links resolve',()=>{
  for(const file of fs.readdirSync('.').filter(x=>x.endsWith('.html'))){
    for(const [,link] of fs.readFileSync(file,'utf8').matchAll(/href="([^"]+\.html)"/g)){
      assert.ok(fs.existsSync(link),link)
    }
  }
})
test('VisionQuest includes the full Westview path and crossover breaks stay in sequence',()=>{
  assert.deepEqual([...items[ids.get(161)].previous],[79,87,111,112,127,151])
  for(const route of [[58,60,59,63,54,64],[68,69,70,71,72,78,79,80,86,87,90,95,96,167,110,111,171],[76,77,82,83,84,85,93,97,98,99,100,101,102]]){
    const indices=route.map(id=>ids.get(id))
    assert.ok(indices.every((n,i)=>Number.isInteger(n)&&(!i||n>indices[i-1])))
  }
})
test('All six guides have unique IDs, one category selector and local artwork',async()=>{
  for(const name of ['index','dc-movies','marvel-comics','dc-comics','asoiaf-screen','asoiaf-books']){
    const html=fs.readFileSync(name+'.html','utf8')
    assert.equal(html.match(/<select\b/g)?.length,1)
    assert.doesNotMatch(html,/omniverseTheme|id="theme"|id="filters"/)
    const groups=vm.runInNewContext(fs.readFileSync((name==='index'?'catalog':name)+'.js','utf8')+';chapters')
    const entries=groups.flatMap(g=>g.items)
    assert.equal(new Set(entries.map(x=>x.id)).size,entries.length)
    const folder=(name==='index'?'marvel-movies':name)+'-poster/'
    const files=new Set(fs.readdirSync(folder))
    for(const g of groups)for(const x of g.items){
      if(!x.poster&&g.era==='Upcoming')continue
      assert.ok(files.has(x.poster),name+' '+x.title)
      await sharp(folder+x.poster).metadata()
    }
    await sharp(html.match(/as="image" href="([^"]+)"/)[1]).metadata()
  }
})
test('Full Marvel order includes classics before every modern crossover',()=>{
  assert.equal(items[0].year,1944)
  assert.equal(items.find(x=>x.era==='Modern').title,'Iron Man')
  for(const [i,x] of items.entries())for(const p of x.previous)assert.ok(ids.get(p)<i,x.title)
})
