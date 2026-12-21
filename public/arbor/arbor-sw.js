const release="ba13944965111d87c369",files=[{"path":"arbor-catalog-e83ffe60c25b4299b375.bin","integrity":"sha256-6D/+YMJbQpmzdasiEIXsndLwVuUKNgcjdCdDndu8Jo4="},{"path":"arbor-programs-5c2381efbb6f3458ed20.bin","integrity":"sha256-XCOB77tvNFjtIESeYiM+M/B0js8Bl2Fs43EKSNiW/aA="},{"path":"arbor-encoder-3fef7290a49a0cbf96d2.bin","integrity":"sha256-P+9ykKSaDL+W0lwknLOBl76B21A0oVSRvHNm17BzJm4="},{"path":"arbor-180.png","integrity":"sha256-DkBKiWDy0qFVgjujdFYxS8c+kAMNgeXU3QUliZfhcsk="},{"path":"arbor-192.png","integrity":"sha256-JkGmO3dZkqnnNZNYc51xiyYF58dX8H0e+os5V1yDQ04="},{"path":"arbor-512.png","integrity":"sha256-QTCYqtjk0xm5IC4CrIsaeb2ypEjGotWQVsWHSSXYHM8="},{"path":"arbor.webmanifest","integrity":"sha256-eIxssZSYbWdVqHhTenpWadXmwrquLDTEY+RXKrybF/Y="},{"path":"index.html","integrity":"sha256-d8KaVxn8fvJqzWGa7/0dz9wPaa+q1VdVJ4auMglmrwU="}]
// Prepended at build time: a unique build id and exact public file digests.
// Cache only the named public assets. Never fall back to caching a navigation,
// arbitrary query, student data, external link or authentication response.
const scope=self.registration.scope
const prefix='arbor:public:'+encodeURIComponent(scope)+':'
const name=prefix+release
const assets=new Map(files.map(({path,integrity})=>[new URL(path,scope).href,integrity]))
const indexURL=new URL('index.html',scope).href
function request(url){
  const cache=url.endsWith('.bin')?'default':'reload'
  return new Request(url,{mode:'same-origin',credentials:'omit',referrerPolicy:'no-referrer',integrity:assets.get(url),redirect:'error',cache})
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(name)
    // Cache.addAll is atomic. A broken publish leaves the old worker in charge.
    await cache.addAll(Array.from(assets.keys(),request))
  })())
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const prior=(await caches.keys()).filter(n=>n.startsWith(prefix)&&n!==name)
    await Promise.all(prior.map(n=>caches.delete(n)))
    await self.clients.claim()
  })())
})
self.addEventListener('message',event=>{
  if(event.data?.type==='apply'&&event.source?.url?.startsWith(scope))event.waitUntil(self.skipWaiting())
})
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  let url=event.request.url
  if(event.request.mode==='navigate'){
    url=url.split('#',1)[0]
    if(url===scope)url=indexURL
  }
  if(!assets.has(url))return
  event.respondWith((async()=>{
    const cache=await caches.open(name)
    const response=await cache.match(url)
    if(response)return response
    // Individual cache entries may be evicted under storage pressure.
    const fresh=await fetch(request(url))
    if(fresh.ok){try{await cache.put(url,fresh.clone())}catch{}}
    return fresh
  })())
})
