---
title: "PJ002 - Event Bus - Illusion"
description: "Users can make multiple requests now!"
date: 2026-09-19
tags: ["computer-science"]
draft: false
---

 To allow multiple users to make requests simultaneously (or at least without waiting for one to finish), I introduced a gateway queue that would act like a buffer. It would collect clients' requests, but the single-request slot universe is still intact. Until the slot is empty, the queue cannot put a request in it. Client would not be required to wait just to put their request, but the turnaround time won't be decreased because the requests will still be waiting. So essentially, it is an illusion.

After this, when I realized that I've stretched this enough, I introduced Redis pubsub in the scene. Moreover, decoupled the whole app into components. 