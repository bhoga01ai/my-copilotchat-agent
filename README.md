# Google ADK + CopilotKit Chat via AG-UI

A full-stack AI chat application with inline chart rendering:

| Layer | Technology |
|---|---|
| **Backend** | Google ADK (`LlmAgent` + Gemini 2.5 Flash) via FastAPI |
| **Connector** | AG-UI Protocol (`ag_ui_adk` + `AGUIToolset`) |
| **Frontend** | Next.js 15 + CopilotKit 1.x (`CopilotSidebar`) |
| **Charts** | SVG pie chart + bar chart rendered inline in chat |

```
User ↔ CopilotSidebar (Next.js :3000)
           ↕  /api/copilotkit
      CopilotRuntime + HttpAgent(@ag-ui/client)
           ↕  AG-UI SSE streaming
      FastAPI server (:8000)
           ↕
      Google ADK LlmAgent + AGUIToolset (Gemini 2.5 Flash)
```

---

## Prerequisites

- [uv](https://docs.astral.sh/uv/getting-started/installation/) (Python package manager)
- Node.js 18+
- A Gemini API key → https://aistudio.google.com/app/apikey

---

## Backend Setup

```bash
cd backend

# 1. Install dependencies (uv auto-selects Python 3.11+)
uv sync

# 2. Set your API key
cp .env.example .env
# Edit .env — set GOOGLE_API_KEY and keep OTEL_SDK_DISABLED=true

# 3. Start the server
uv run python main.py
# → Running on http://localhost:8000
```

---

## Frontend Setup

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → Running on http://localhost:3000
```

Open http://localhost:3000 and chat in the sidebar.

---

## Project Structure

```
my-copilotchat-agent/
├── backend/
│   ├── agent.py           # ADK LlmAgent + AGUIToolset (exposes frontend tools)
│   ├── main.py            # FastAPI + CORS + AG-UI endpoint
│   ├── pyproject.toml     # uv project config & dependencies
│   └── .env.example       # GOOGLE_API_KEY, PORT, OTEL_SDK_DISABLED
└── frontend/
    ├── app/
    │   ├── api/copilotkit/
    │   │   └── route.ts   # CopilotRuntime + HttpAgent pointing to :8000
    │   ├── components/
    │   │   ├── PieChart.tsx   # SVG pie chart component
    │   │   └── BarChart.tsx   # SVG bar chart component
    │   ├── layout.tsx     # CopilotKit provider (agent="assistant")
    │   ├── page.tsx       # useCopilotAction registrations + CopilotSidebar
    │   └── globals.css
    ├── package.json
    └── tsconfig.json
```

---

## Frontend Chart Tools

Two chart tools are registered via `useCopilotAction` in `page.tsx`. The agent calls them automatically based on context:

| Tool | When the agent uses it |
|---|---|
| `renderPieChart` | Proportions, percentages, part-of-whole breakdowns |
| `renderBarChart` | Comparing values across categories, rankings, trends |

**Example prompts:**
- *"Show me a pie chart of browser market share"*
- *"Compare quarterly sales: Q1 120, Q2 145, Q3 98, Q4 210"*
- *"Make a chart: Python 45%, JavaScript 30%, TypeScript 15%, Other 10%"*

---

## Adding Frontend Tools

Register a new tool in `frontend/app/page.tsx`:

```tsx
useCopilotAction({
  name: "myTool",
  description: "Describe when the agent should call this.",
  parameters: [
    { name: "param1", type: "string", description: "..." },
  ],
  handler: async (args) => args,          // required — even a pass-through
  render: ({ args, status }) => (         // renders inline in the chat
    <MyComponent {...args} />
  ),
});
```

Then mention the tool in the agent instruction in `backend/agent.py` so Gemini knows to call it.

---

## Built-in Data Analysis Tools

Six Python tools are registered in `backend/tools.py` and available to the agent out of the box:

| Tool | Description | Example prompt |
|---|---|---|
| `calculate_statistics` | Mean, median, std dev, min, max, range for a list of numbers | *"Analyze these scores: 78, 92, 85, 67, 90"* |
| `calculate_growth_rate` | % change between two values | *"What's the growth rate from 200 to 350?"* |
| `calculate_percentages` | Convert raw counts to percentage breakdowns | *"Turn these sales into percentages: A=400, B=250, C=150"* |
| `sort_data` | Rank items by value ascending or descending | *"Rank these countries by GDP: ..."* |
| `filter_data` | Filter items above or below a threshold | *"Which products sold more than 1000 units?"* |
| `calculate_correlation` | Pearson correlation between two numeric series | *"Is there a correlation between age [25,30,35] and salary [40k,55k,70k]?"* |

The agent automatically chains these with chart tools — e.g. it will call `calculate_percentages` then `renderPieChart` in a single turn.

---

## Adding Backend Tools

To add Python-side tools to the agent, edit `backend/agent.py`:

```python
from google.adk.agents import LlmAgent
from ag_ui_adk import AGUIToolset

def get_weather(location: str) -> str:
    """Get the current weather for a location."""
    return f"It's sunny in {location}!"

root_agent = LlmAgent(
    name="assistant",
    model="gemini-2.5-flash",
    instruction="You are a helpful assistant.",
    tools=[AGUIToolset(), get_weather],   # keep AGUIToolset() to retain frontend tools
)
```

---

## Sample Prompts

Copy-paste any of these into the chat sidebar to try the agent:

### Charts
| Prompt | What happens |
|---|---|
| `Show me a pie chart of browser market share` | Renders a pie chart with Chrome, Safari, Firefox, Edge, etc. |
| `Make a pie chart: Python 45%, JavaScript 30%, TypeScript 15%, Other 10%` | Renders a pie chart from the given percentages |
| `Bar chart of top 5 programming languages by popularity` | Renders a bar chart of language rankings |
| `Compare quarterly revenue: Q1 120k, Q2 145k, Q3 98k, Q4 210k` | Renders a bar chart comparing quarters |

### Descriptive Statistics
| Prompt | What happens |
|---|---|
| `Analyze these exam scores: 88, 72, 95, 61, 84, 79, 91, 68` | Calls `calculate_statistics` → renders `StatsCard` |
| `Give me stats on: 12.5, 14.2, 11.8, 15.0, 13.3, 9.7, 16.1` | Summary stats with mean, median, std dev, range |

### Growth Rate
| Prompt | What happens |
|---|---|
| `Revenue grew from 1.2M to 1.8M — show the growth rate` | Calls `calculate_growth_rate` → renders `GrowthCard` |
| `Users dropped from 50,000 to 38,000. What's the change?` | Shows negative growth with percentage decrease |
| `What's the growth from 200 to 350?` | Simple growth rate card |

### Percentages & Breakdowns
| Prompt | What happens |
|---|---|
| `Turn these sales into a pie chart: Product A=400, B=250, C=150, D=200` | Calls `calculate_percentages` → renders `PieChart` |
| `Market share breakdown: Apple 32, Samsung 28, Xiaomi 14, Others 26` | Percentage pie chart |

### Sorting & Filtering
| Prompt | What happens |
|---|---|
| `Rank these cities by population: Tokyo=14M, Delhi=11M, Shanghai=24M, Mumbai=21M` | Calls `sort_data` → renders `DataTable` with ranks |
| `Which of these products sold more than 500 units? Laptop=820, Phone=1200, Tablet=340, Watch=610` | Calls `filter_data` → renders filtered `DataTable` |
| `Sort descending: Coffee=320, Tea=210, Juice=180, Water=450, Soda=95` | Ranked table |

### Correlation
| Prompt | What happens |
|---|---|
| `Is there a correlation between hours studied [2,4,6,8,10] and grades [60,70,75,85,95]?` | Calls `calculate_correlation` → renders `CorrelationCard` |
| `Correlation between temperature [15,20,25,30,35] and ice cream sales [100,150,200,280,350]` | Positive correlation gauge |
| `Check correlation: ad spend [1000,2000,3000,4000] vs conversions [50,55,52,58]` | Weak correlation example |

### Chained Analysis
| Prompt | What happens |
|---|---|
| `Analyze and visualize: sales data Europe=340, Asia=520, Americas=410, Africa=90` | Percentages → Pie chart in one turn |
| `Give me stats and a bar chart for: 45, 67, 23, 89, 55, 72, 38, 91, 60` | Stats card + bar chart back-to-back |

---

## Notes

- **`AGUIToolset()`** must stay in `tools=[...]` — it dynamically injects frontend tool definitions from the AG-UI `RunAgentInput` into the LLM's tool list each request.
- **`OTEL_SDK_DISABLED=true`** silences non-fatal OpenTelemetry context warnings from ADK on Python 3.13.
- The backend uses **in-memory sessions** (`use_in_memory_services=True`) — sessions reset on server restart.
