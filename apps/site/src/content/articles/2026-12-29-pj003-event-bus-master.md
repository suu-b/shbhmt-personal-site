---
title: "PJ003 - Event Bus - Master"
description: "A better, more rich, decoupled approach to the problem"
date: 2026-12-29
tags: ["computer-science"]
draft: false
---

I introduced Redis pubsub into the scene. It removed the queue. I made a few architectural choices to divide the whole system into components. I made efforts to keep them decoupled as much as I could.

Redis allowed multi-user support as it gave a distributed cache to store requests with a pubsub mechanism to notify workers. Native notify_all() was used previously to notify servers about a new request. But it had one major issue: I could notify them that a request had arrived, but couldn't directly publish the request to them. They had to read from a common, critical dictionary. Redis abstracted this a lot.

All clients were being exposed to an API. They could make requests, once picked up, track the progress, and get the history of all the completed requests. All this through simple HTTP calls.

Redis operated on a host and port. Each worker and the server initialized their own Redis instance. This proved to be a very decoupled and flexible approach.

Real-time updates were provided to the client about the completion of their request by the respective server. All this through SSE - Server-Sent Events.

I created a UI for it for easy testing. You can see the historical view and the client with the real-time updates.
<br/> 
### A Mature System and a future scope
he current master system is way more mature than where I started. It can be defined as follows:

A Distributed Request Dispatch System where work is broadcast to multiple workers. Ownership is determined through the first-claim mechanism. Workers stream real-time updates back to clients until completed.

And I bet this is not the end, but yet another checkpoint. There are many shortcomings in the system. First of all, it assumes everything is up and well. I have not made it very robust. It is highly dependent on Redis, and if it silently goes down, the whole system will be unusable. Moreover, the worker streams events to the client, so there is no two-way communication.

Given all of this, we can easily conclude there is a lot of future scope and the current system is nowhere close to the real world.

I will further spend my coming weeks revising it or perhaps trying new approaches.

