var e=`---
title: Hello World
date: 2026-07-25
---

I don't really have enough confidence to post on linkedin or facebook, but still want a space to share my learnings and thought processes on my projects so this page is where I'll do so.

The version controlled is done via github, but I'll try to keep things as accurate as possible in terms of when the blogs are posted and committed on github. This means anyone can check if the blog was edited / deleted via checking the github repo for changelogs.

I've never really gotten to building a port folio website for the past 7 years I've dabbled in software/web development. The only excuse I can come up with is that I'm not confident enough to make one with the knowledge I have. Even then, it all comes down to the fact that I'm just not committed enough to this field, and I feel like I need to take that step to crack out of my shell and actually make something for the world to see.

These blogs also work to de-rust my writing skills and make sure I can write proper documentation that others can read and understand my thoughts. Truly hope I don't have to delete these out of embarassment.
`,t=`---
title: July Reflection
date: 2026-07-31
---

I set a goal on 30th June to improve my prospect of employment by working on projects using tech stacks I've heard of but didn't get to try out, in sprints. The plan was to plan a sprint every week and do a review at the end of the week to plan the next sprint.

The first 2 week went well, even better than planned as introducing myself to claude code helped me get the productivity up to the point where I could complete 2 of the projects I had in mind within the sprint timeline. Third week and on, however, was more chaotic and disorganized. While I thought of the first 2 project on the 30th of June, I couldn't really come up with an idea for a third project in time, so I used the third week to work on my github website. Then I thought of creating a demo for a customizable digital storefront I can use as a demo for freelance developer posting, which I then worked on for the next 2 weeks.

The problem I had with the third project was that the scope wasn't defined, unlike the first 2 projects which I had a clear scope in mind and could iteratively develop. On the third project, I really just come up with ideas on improvement day by day, which resulted in a much less polished product and more of an "anything goes" project. I really put too much incentive on getting something out everyday to make my github look green rather than really thinking through how to make the project look good. Now that I really think about it, I'd value a work that took 3 days to complete but actually checks all the requirements and more, rather than daily updates which over 3 days complete like half the requirements.

For the next month of August, I'll probably put less incentive into actually committing everyday, but rather really make the commits count. I'm expecting more days where no contribution is made, but also a brighter shade of green on my github page. I'll also actually leave out a day for sprint planning, so I can actually focus on planning schedule and requirements for the things I'll work on for the sprint rather than half-assedly thinking of some random idea and making random adjustments down the line.

There's still a lot of things I can work on, and I'm optimistic that if I can keep this up for the remaining of this year I'll come out a lot more confident and employable as a piece in the job market.
`;function n(e){let t=e.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!t)return{data:{},content:e.trim()};let[,n,r]=t,i={};for(let e of n.split(/\r?\n/)){let t=e.indexOf(`:`);if(t===-1)continue;let n=e.slice(0,t).trim();i[n]=e.slice(t+1).trim()}return{data:i,content:r.trim()}}var r=Object.entries(Object.assign({"../content/blogs/hello-world.md":e,"../content/blogs/july-reflection.md":t})).map(([e,t])=>{let r=e.split(`/`).pop().replace(/\.md$/,``),{data:i,content:a}=n(t);return{slug:r,title:i.title??r,date:i.date??``,excerpt:i.excerpt??``,content:a}}).sort((e,t)=>e.date<t.date?1:-1);function i(e){return r.find(t=>t.slug===e)}export{i as n,r as t};