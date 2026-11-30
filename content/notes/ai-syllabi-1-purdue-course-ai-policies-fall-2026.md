---
title: 'AI in Syllabi (1): Purdue Course AI Policies, Fall 2026'
description: ''
pubDate: 2026-11-29
series:
  id: ai-syllabi
  order: 1
draft: false
cover: false
---

Purdue [leaves AI rules to each instructor](https://www.purdue.edu/teaching-learning/instructors/ai.php), so every course writes its own. I coded every one of them for Fall 2026: 4,756 course sections on the West Lafayette campus.

**Most Purdue courses allow AI. Of the 2,920 policies that state a rule of their own, 79% accept student AI use, 19% prohibit it and 2% discourage it.** But the colleges are far apart. Liberal Arts prohibits AI in 39% of its policies, Education in 7%.

## The data

The data is the AI Policy section of every Fall 2026 syllabus on Purdue's West Lafayette campus. The policies come from Purdue's Simple Syllabus. The AI policy sections were collected under an IRB-approved research protocol and are no longer public, so results are reported only in aggregate, with no instructor or course identified.

|  | Count |
| --- | --- |
| Course sections | 4,756 |
| Distinct policy texts | 3,081 |
| Departments | 77 |
| Colleges | 11 |

Many sections share one text, so the charts count **distinct policy texts**, not sections. Each text counts once per college or department, however many sections use it (24 texts appear in more than one college). Policies that state no rule of their own are left out of the charts.

## How each policy was labeled

Each policy was labeled by Claude Sonnet 5.5, following a decision tree I wrote. The tree asks one question at a time:

1. **Q0.** Does the policy state any rule or view of its own about student AI use? If not, it is set aside.
2. **Q1.** Does it ban AI for all of the course's work? Then it **prohibits** AI.
3. **Q2.** Leaving partial bans aside, what does it say about the uses left? It **accepts** AI if it allows some use, **discourages** AI if it advises against it, and **prohibits** AI if it only bans some uses.
4. **Q3.** Does any AI use need the instructor's approval first? A yes or no on every policy.
5. **Q4.** For policies that accept AI: what may AI do? A policy that names no task is **general use**. Named uses are sorted by what AI does (**direct**: it supplies the answer or the content, or **collaborative**: it supports the student's own work) and what for (**problem solving** or **output creation**).

Before the tree, text that is not a rule about student AI use is set aside: integrity statements that never mention AI, the instructor's own AI use, spell checkers and calculators, and bans on homework or exams alone.

Unclear cases get a second look. The first pass flags a policy when the model is unsure, when a quoted sentence does not match the policy word for word, or when a code check finds a clause worth rechecking. A second, more careful pass then walks the tree again, and what is still unclear I decide by hand.

![The decision tree](/images/ai-syllabi/decision-tree.png)
*The decision tree*

## What the labels look like

One real Purdue policy for each label, with the sentence that decided it.

Two cases are easy to get wrong:

- **A ban the instructor can lift is still a ban.** "Please do not use Chatbots, LLMs and/or other generative AI unless specifically directed to do so" is labeled **prohibits**, with the approval flag on.
- **Reporting AI use is not asking for approval.** "You must report what system you used, and for what purposes" accepts AI for general use, with the approval flag off.

![Sample policies for each label](/images/ai-syllabi/sample-policies.png)
*Sample policies for each label*

## Most courses allow AI, but Liberal Arts stands apart

Across all colleges, 79% of policies accept AI, 19% prohibit it and 2% discourage it. Every college except Liberal Arts accepts AI in at least 74% of its policies. Education (93%) and the Daniels School of Business (92%) accept the most. Liberal Arts accepts AI in 59% and prohibits it in 39%, twice the campus rate. Pharmacy comes next at 26% prohibit, on only 47 policies.

Discouraging AI is rare everywhere. The highest shares are Veterinary Medicine (8%) and Science (6%).

![AI policy stance by college](/images/ai-syllabi/stance-by-college.png)
*Do Purdue course policies allow students to use AI? By college*

## A quarter of the yeses come with "ask first"

Allowing AI often comes with a condition. 26% of the policies that accept AI (599 of 2,295) make some use depend on the instructor's approval: ask first, get written approval, or use AI only where the instructor allows. And 21% of the policies that prohibit AI (116 of 558) let the instructor lift the ban.

The share varies widely by college. Veterinary Medicine requires approval in 52% of its accepting policies, Libraries and Information Studies in 45% and Health and Human Sciences in 43%. Engineering (16%) and Science (20%) ask for it least. Citing or disclosing AI use does not count as approval here.

![Instructor permission by college](/images/ai-syllabi/approval-by-college.png)
*Do Purdue course policies require instructor permission for AI use?*

## AI may help, but rarely give the answer

Of the 2,295 policies that accept AI, 70% name specific uses, and 30% allow AI in general without naming a task.

Among the 1,602 that name uses, AI is mostly allowed to support the student's own work:

| Kind of use | Share of policies naming uses |
| --- | --- |
| Collaborative problem solving (explain, check, debug) | 68% |
| Collaborative output creation (plan, edit, polish) | 63% |
| Direct output creation (AI writes text, code, images) | 21% |
| Direct problem solving (AI answers the questions) | 4% |

A policy can name several kinds, so the shares add up to more than 100%.

Colleges lean different ways. Science (88%) and Pharmacy (90%) allow collaborative problem solving most, but collaborative output creation in only 33% and 38%. Education (88%), Veterinary Medicine (93%) and Libraries and Information Studies (93%) lean the other way, toward help with writing and other output. Direct problem solving stays at 10% or less in every college.

![Permitted uses by college](/images/ai-syllabi/uses-by-college.png)
*What do Purdue course policies let students use AI for?*

## The strictest departments are in the humanities

Among the 71 departments with at least 10 policies, the five that prohibit AI most are all in Liberal Arts: History (57%), Political Science (55%), Languages and Cultures (50%), Interdisciplinary Studies (49%) and Philosophy (41%). In History and Political Science, more policies prohibit AI than accept it.

A college's average can hide wide gaps. In Science, Computer Science accepts AI in 88% of its policies and Chemistry in 54%, with 36% prohibiting. In Engineering, the range runs from 74% (Civil) to 100% (Engineering Education). At the other end, five departments prohibit AI in none of their policies, among them Marketing and Quantitative Methods in the Daniels School of Business.

![AI policy stance by department](/images/ai-syllabi/stance-by-department.png)
*Do Purdue course policies allow students to use AI? By department (departments with fewer than 10 policies are drawn lighter)*

## Limits

- **One campus, one term.** Fall 2026 at West Lafayette only.
- **What the policy says, not what happens in class.** An instructor may say more in person than the syllabus does.
- **Policies, not students.** Each distinct text counts once, whether one section or forty use it.
- **Model labels.** The labels come from Claude Sonnet 5.5. They matched a second model on 97% of a random 300, which shows consistency, not accuracy against a person.

## What it means

In short, four things stand out in Purdue's Fall 2026 course policies:

1. **Most courses allow AI.** 79% of policies accept it, and only 19% ban it.
2. **The college makes a big difference.** Liberal Arts bans AI in 39% of its policies, and History and Political Science ban it more often than they allow it. Education and Business allow it in over 90%.
3. **Yes often comes with conditions.** A quarter of the policies that allow AI make students ask the instructor first.
4. **AI is allowed as a helper, rarely as the answer.** Policies that name uses mostly let AI explain, check or edit the student's own work. Only 4% let it answer the questions.
