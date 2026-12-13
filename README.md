# MA BioStat AI

**Intelligent Research & Statistical Analysis Platform**

[**Open MA BioStat AI**](https://awang-nawi.github.io/ma-biostat-ai-web/) · [**Beginner’s guide**](https://awang-nawi.github.io/ma-biostat-ai-web/methods-guide.html) · [**Sample size calculator**](https://awang-nawi.github.io/ma-biostat-ai-web/sample-size-calculator.html)

MA BioStat AI is a free web application for postgraduate students, lecturers, clinicians and health researchers. It helps users turn a research question into a study plan, calculate a sample size, analyse data and write up findings. The browser edition runs without a sign-in.

## [AI Interactive Research Design Advisor](https://awang-nawi.github.io/ma-biostat-ai-web/study-design.html)

Start with one quantitative health research objective in English. The advisor suggests the study aim and asks about timing, assignment, measurements and recruitment. Confirm or change each suggestion. For a worked example, choose **Dental caries**, **Start interview**, a single survey and a complete list of eligible people.

The report covers the preferred design, alternatives, reasons, strengths and limitations, sampling, sample size, analysis and a methodology draft. Download the editable Word file, copy the methods or export the answers before refreshing the tab. The **Manual form** remains available for saved projects.

A local text classifier and explicit study design rules guide the interview. Calculations use the statistical engine. Illustrative values need evidence before use. For complex models requiring separate planning, the report identifies missing inputs and leaves recruitment open. Check the plan, complete bracketed prompts and obtain the necessary review before collecting data.

## Explore the six modules

| Tool | Research task |
| --- | --- |
| [Study design](https://awang-nawi.github.io/ma-biostat-ai-web/study-design.html) | Identify outcomes, predictors and hypotheses. Build a study plan and export it. |
| [Sample size](https://awang-nawi.github.io/ma-biostat-ai-web/sample-size-calculator.html) | Estimate recruitment after dropout, statistical power and effect sizes. |
| [Analysis advisor](https://awang-nawi.github.io/ma-biostat-ai-web/statistical-test-advisor.html) | Choose a statistical test based on the outcome, study design and measurement schedule. |
| [Data analysis](https://awang-nawi.github.io/ma-biostat-ai-web/data-analysis.html) | Open a CSV, TSV or Excel workbook. Explore the data, run tests and download reports. |
| [Results interpreter](https://awang-nawi.github.io/ma-biostat-ai-web/results-interpreter.html) | Interpret confidence intervals, effect estimates and p-values. Draft a results paragraph. |
| [Prediction lab](https://awang-nawi.github.io/ma-biostat-ai-web/prediction-lab.html) | Train a model, check its predictions against held-out observations and compare with a baseline. |

## Try the blood pressure example

1. Open the [methods guide](https://awang-nawi.github.io/ma-biostat-ai-web/methods-guide.html) in a new tab and select **Load clinic example**.
2. Check the outcome `sbp_baseline`, the grouping variable `clinic` and **Welch (unequal variances)**.
3. Select **Run analysis**, then **Interpret result**.

The example uses 128 synthetic records. Mean systolic blood pressure is 129.45 mmHg in Clinic A and 134.75 mmHg in Clinic B. The estimated difference (A minus B) is −5.30 mmHg with a 95% confidence interval from −8.75 to −1.85 mmHg.

## Data and reproducibility

- Calculations run in your browser. Use de-identified data and check assumptions before reporting findings.
- **Save on this device** in the manual form saves the study plan in your current browser profile. Anyone using that profile can reopen it.
- Download reports and reproducibility packages before closing the tab. **Code & inputs (ZIP)** can include the original data. Share the archive only with authorised recipients.
- Keep private research data, credentials and participant details out of this public repository and its issues.

This repository contains the files served by GitHub Pages. The public application is designed for research and teaching.
