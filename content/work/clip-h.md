---
title: CLIP-H
description: 'Toward Trustworthy Hypotheses: Interpretable Clinical Prediction with LLMs'
paper: https://openreview.net/forum?id=StFJpkNqHl
github: https://github.com/Xuanyu6Chen/CLIP-H
tags: []
types: [research]
order: 0
---

GenAI for Health Workshop @ NeurIPS 2026 · Sydney · Poster

## The question

An LLM can turn a patient's record into a plain-language hypothesis, like "patients still unable to eat normally a day after admission tend to stay longer." That makes a prediction easier to read and to question. But hypotheses from a directly prompted LLM are often vague or clinically wrong, and nothing checks whether they hold for patients the model has not seen.

![Direct prediction, direct hypotheses, and CLIP-H](/images/clip-h/three-ways-to-predict.png)
*Three ways to predict from patient profiles*

## What CLIP-H does

CLIP-H grounds each hypothesis in the data before an LLM writes it, then keeps only the ones that hold up.

1. **Find concepts.** A sparse autoencoder learns concepts from patient-profile embeddings and keeps those linked to the outcome.
2. **Name and check them.** An LLM names each concept. Names that do not match the concept are dropped. The rest are refined, critiqued, merged, and kept only if they hold on held-out patients.
3. **Predict from them.** The hypotheses that survive become the features of a simple logistic model, so every prediction breaks down into named clinical concepts.

![The CLIP-H pipeline](/images/clip-h/how-clip-h-works.png)
*How CLIP-H works*

## What we found

- In a blinded clinical review, 94.6% of CLIP-H hypotheses were judged medically sound, against 81.3% for hypotheses written directly by an LLM.
- Across five MIMIC-IV prediction tasks, CLIP-H predicted better (AUROC) than direct hypothesis generation on every task and with both LLMs, and came close to strong feature-based models.

## My part

I was a co-first author, working with collaborators at Purdue. I led three of the five tasks: 30-day readmission, a hospital stay over 3 days, and an ICU stay over 4 days. I also prepared the public code.

## Poster

![The CLIP-H poster](/images/clip-h/poster.png)
*Poster, GenAI for Health Workshop @ NeurIPS 2026*
