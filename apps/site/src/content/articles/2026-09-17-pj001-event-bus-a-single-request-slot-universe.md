---
title: "PJ001 - Event Bus - A Single Request-Slot Universe"
description: "I created a single request slot universe using Python's multiprocessing library"
date: 2026-09-17
tags: ["computer-science"]
draft: false
---

 I began with Python because I had no intent to deal with langugle Request-Slot Universeage intricacies. I wanted a language where I can focus primarily on design (Vibe coding is another option as well, though I did not want to get things done, but rather learn at each point of the process).
<br/>
I planned that I would require a few components:
<br/>
- Clients: Clients would create requests.
- Workers: These workers (called Servers in my repo) would be responsible for fulfilling the client's requests. They would be independent entities lurking in the system, looking for jobs.
- The System: Responsible for spinning up the workers.
- And a publishing mechanism -- whenever a client creates a request, all available workers must be notified. They may pick it up or just ignore.
<br/>
A quick LLM interaction pointed me towards Redis pubsub for the publishing mechanism. I was tempted to leverage it; however, I decided to refrain and first try to simulate the system using native Python as much as I can.

This resulted in the first checkpoint: 

###  A Single Request-Slot Universe
 I leveraged the multiprocessing library of Python to spin up a distributed system in the project. Servers (Workers) and Clients were all different Python processes. A Client could put their request in a single global slot; once filled, every server will be notified. Some of them would ignore the request, others would show interest. Only one will be able to claim it and proceed further.

This was a first step and actually a naive approach. Consequently, there were many issues. The major issue was that no other client could put their request until the slot was empty. In other words, No Multi-user support.

<br/>

The easiest way to achieve this would be to add an illusion to end clients that they are actually making requests simultaneously. 