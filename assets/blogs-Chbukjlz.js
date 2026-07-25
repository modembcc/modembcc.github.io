var e=`---
title: Hello World
date: 2026-07-25
---

I don't really have enough confidence to post on linkedin or facebook, but still want a space to share my learnings and thought processes on my projects so this page is where I'll do so.

The version controlled is done via github, but I'll try to keep things as accurate as possible in terms of when the blogs are posted and committed on github. This means anyone can check if the blog was edited / deleted via checking the github repo for changelogs.

I've never really gotten to building a port folio website for the past 7 years I've dabbled in software/web development. The only excuse I can come up with is that I'm not confident enough to make one with the knowledge I have. Even then, it all comes down to the fact that I'm just not committed enough to this field, and I feel like I need to take that step to crack out of my shell and actually make something for the world to see.

These blogs also work to de-rust my writing skills and make sure I can write proper documentation that others can read and understand my thoughts. Truly hope I don't have to delete these out of embarassment.
`;function t(e){let t=e.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!t)return{data:{},content:e.trim()};let[,n,r]=t,i={};for(let e of n.split(/\r?\n/)){let t=e.indexOf(`:`);if(t===-1)continue;let n=e.slice(0,t).trim();i[n]=e.slice(t+1).trim()}return{data:i,content:r.trim()}}var n=Object.entries(Object.assign({"../content/blogs/hello-world.md":e})).map(([e,n])=>{let r=e.split(`/`).pop().replace(/\.md$/,``),{data:i,content:a}=t(n);return{slug:r,title:i.title??r,date:i.date??``,excerpt:i.excerpt??``,content:a}}).sort((e,t)=>e.date<t.date?1:-1);function r(e){return n.find(t=>t.slug===e)}export{r as n,n as t};