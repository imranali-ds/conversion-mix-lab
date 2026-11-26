# Conversion Mix Lab

Should a marketing team move budget to Search because its observed conversion rate is higher? This small interactive business intelligence project demonstrates direct standardization and Simpson’s paradox. Move the audience slider to compare Search and Social at the same returning-visitor share.

[Launch the dashboard](https://imran-data-studio.warmessay64.chatgpt.site/conversion-mix/index.html)

## Dataset and method

The four aggregate rows in `data.json` were constructed for this project. They represent synthetic sessions, with at most one order per session. Channel is Search or Social and audience is New or Returning. Sessions and orders are integer counts. The example contains no customer records or external data.

Observed conversion is total orders divided by total sessions within each channel. With returning share w, the adjusted conversion is w times returning conversion plus (1 − w) times new conversion. The default 50% is the pooled returning share across both channels.

| Audience | Search | Social |
|---|---:|---:|
| New | 8/200 = 4% | 48/800 = 6% |
| Returning | 192/800 = 24% | 56/200 = 28% |
| Observed mix | 200/1000 = 20% | 104/1000 = 10.4% |
| Equal audience mix | 14% | 17% |

Search has 80% returning traffic and Social has 20%. Matching the mix reverses the ranking. Hold a proposed shift to Search based on the aggregate rate. A real budget decision needs acquisition cost, profit and a controlled comparison. Constructed session counts cannot identify a causal effect or forecast returns.

## Run locally

Use Python 3. From the repository root run:

```sh
python3 verify.py
python3 -m http.server 8000
```

Open http://localhost:8000 in a browser. The dashboard uses vanilla JavaScript. The independent SQLite check reconciles the observed totals, verifies the pooled mix and compares all 101 slider positions against the two within-group rate formulas.
