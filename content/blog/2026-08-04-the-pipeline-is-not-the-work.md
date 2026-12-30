---
title: Pipelines break when the data changes
author: Jacob Säker
excerpt: I built analytics tools and the pipelines that fed them. The data kept changing, and each time someone had to fix a pipeline that had worked until then. This is why I'm building Knyta.
coverImage: /images/knyta.webp
tags:
  - knyta
  - data-ingestion
  - ai-agents
  - building-in-public
---

For a few years I built analytics tools, and I also built the pipelines that fed them. A pipeline is code that takes data from one place, reshapes it and stores it where a tool can use it. Ingesting data was the largest time sink at the company where I worked. Analytics was what I got to do when the pipelines were quiet.

At my first job I built a tool for CSV files (tables saved as plain text), so the developers would get their time back. You wrote down once where each column should go and pointed the tool at a folder. Every file that arrived there became rows in our system. The files still changed, of course. A customer would rename a column, add one or move one. Our support team owned those settings and could correct them in minutes, but the people we had on call had to step in for the files too.

Other data came from APIs, where one system asks another for it, and we had people on call for those pipelines as well. The pipelines were fine, but the services they took data from kept changing. One would be down for an hour, a login would expire, or the data would come back in a new shape. Each time, a developer had to fix the code and fetch what we'd missed. Meanwhile the person using our product saw a wrong number for a day.

No single fix was the problem, neither for the files nor for the APIs. We built a pipeline once, but the fixes kept coming for as long as the data did, and each one that reached the people on call took them away from other work.

## Files that other people send you

At that job I already wanted a system that could find what had changed and adjust to it without calling a developer. About a year ago I started to think that an AI agent could do that. An agent is a program where a language model, the AI behind today's chat assistants, works through a task step by step. Agents have also made apps much cheaper to build, but the data behind the apps hasn't become cheaper. Every app I want to build joins sources that were never meant to meet. Getting that data in has taken more of my evenings than the app itself.

I ran into this with my own money. I kept a Google Sheet that tracked my net worth across several banks, and some banks give files that the sheet can't read. So I built a wealth tracker, and I use it to test the system I'm building. That system is called Knyta, which is Swedish for "to tie a knot". It takes the files that other people send you and writes what's in them into your database.

A changed file can be read wrong and still look right, which worries me more than a file that fails. Last month's balances mustn't end up in this month's rows, and a loan mustn't land among the assets. There are judgements to make, too, such as whether two files from the same bank belong together. The settings in my old CSV tool couldn't express that, and it's why I want an agent for the job.

## What happens when a file changes

In Knyta, an agent writes the pipeline, and a person reviews it, with the data it would load, before anything reaches your database. After that, plain code runs the pipeline day after day with no AI involved. The approval is for the pipeline, so the next file of the same shape normally doesn't need a new one. If its values look wrong, it stops and waits for a person.

When a sender changes the shape, an agent works out a correction and asks a person to approve it. Until then, the changed file isn't loaded. That way, fixing a changed file doesn't have to start with a developer digging through logs.

The agent that makes the correction has to read what strangers wrote, and a file can hold text written to mislead an AI. So the agent has no login to your live database, and nothing it writes runs against that database until a person has approved it. That limits the damage, but it doesn't solve the problem.

Knyta runs for my own wealth tracker, and it isn't a service you can sign up for. When a file or a database needs something that Knyta doesn't handle yet, support for it can often be built. I want Knyta to need fewer approvals, and eventually I want people to set up pipelines themselves.

For now, I'm taking on a small number of pipelines, and we'd set yours up together. If files reach you in a shape you don't control, you can write to me at [jacob@handsala.com](mailto:jacob@handsala.com). Knyta's site is [knyta.net](https://knyta.net).
