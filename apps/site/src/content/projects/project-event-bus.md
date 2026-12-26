---
title: "Event Bus"
description: "A Distributed Request Dispatch System where work is broadcast to multiple workers. Ownership is determined through first-claim mechanism. Workers stream real-time updates back to clients until completed."
thumbnail: "/assets/project-cards/event-bus.png"
techStack: ["Redis Pubsub", "Multiprocessing", "Python", "Distributed Systems"]
github: "https://github.com/suu-b/event-bus"
---

Once, I was discussing Gig businesses like Zomato, Swiggy, and Rapido with my friend on a call. Though the discussion primarily concerned the business side of these companies, there were brief moments when we kinda touched their technical side. Being an engineering student, I felt fascinated by it. After our call was over, I began wondering how their infra works: serving requests of hundreds of clients and distributing them to the on-field employees. At the same time, mitigating the non-determinism involved, it is upon the on-field person's will to accept or deny pending requests.

I thought -- how can I simulate this whole system right in my PC?

Here you can find the journal articles of the project:
- [A Single Request-Slot Universe](/articles/2026-09-17-pj001-event-bus-a-single-request-slot-universe)
- [Illusion!](/articles/2026-09-19-pj002-event-bus-illusion)
- [Master](/articles/2026-09-29-pj003-event-bus-master)
