"use client";

import { useCopilotAction } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import PieChart from "./components/PieChart";
import BarChart from "./components/BarChart";
import StatsCard from "./components/StatsCard";
import GrowthCard from "./components/GrowthCard";
import DataTable from "./components/DataTable";
import CorrelationCard from "./components/CorrelationCard";
import LineChart from "./components/LineChart";

export default function Home() {
  useCopilotAction({
    name: "renderPieChart",
    description:
      "Render a pie chart in the chat. Use this whenever the user asks for a chart, graph, visualization, or breakdown of data into categories.",
    parameters: [
      {
        name: "title",
        type: "string",
        description: "Title displayed above the chart",
      },
      {
        name: "data",
        type: "object[]",
        description: "Array of slices, each with a label and numeric value",
        attributes: [
          { name: "label", type: "string", description: "Slice label" },
          { name: "value", type: "number", description: "Numeric value" },
        ],
      },
    ],
    handler: async (args) => args,
    render: ({ args, status }) => {
      if (status === "inProgress" && (!args.data || args.data.length === 0)) {
        return (
          <div style={{ color: "#8888a0", padding: "0.75rem", fontStyle: "italic" }}>
            Building chart...
          </div>
        );
      }
      return <PieChart title={args.title} data={args.data ?? []} />;
    },
  });

  useCopilotAction({
    name: "renderBarChart",
    description:
      "Render a bar chart in the chat. Use this when the user wants to compare values across categories, or asks for a bar/column chart.",
    parameters: [
      {
        name: "title",
        type: "string",
        description: "Title displayed above the chart",
      },
      {
        name: "data",
        type: "object[]",
        description: "Array of bars, each with a label and numeric value",
        attributes: [
          { name: "label", type: "string", description: "Bar label" },
          { name: "value", type: "number", description: "Numeric value" },
        ],
      },
    ],
    handler: async (args) => args,
    render: ({ args, status }) => {
      if (status === "inProgress" && (!args.data || args.data.length === 0)) {
        return (
          <div style={{ color: "#8888a0", padding: "0.75rem", fontStyle: "italic" }}>
            Building chart...
          </div>
        );
      }
      return <BarChart title={args.title} data={args.data ?? []} />;
    },
  });

  useCopilotAction({
    name: "renderStatsCard",
    description:
      "Display a descriptive statistics summary card. Use this after calling calculate_statistics to visualize the results.",
    parameters: [
      { name: "title", type: "string", description: "Card title" },
      { name: "count", type: "number", description: "Number of values" },
      { name: "sum", type: "number", description: "Sum of values" },
      { name: "mean", type: "number", description: "Arithmetic mean" },
      { name: "median", type: "number", description: "Median value" },
      { name: "mode", type: "number", description: "Mode value" },
      { name: "std_dev", type: "number", description: "Standard deviation" },
      { name: "min", type: "number", description: "Minimum value" },
      { name: "max", type: "number", description: "Maximum value" },
      { name: "range", type: "number", description: "Range (max - min)" },
    ],
    handler: async (args) => args,
    render: ({ args, status }) => {
      if (status === "inProgress" && !args.count) {
        return <div style={{ color: "#8888a0", padding: "0.75rem", fontStyle: "italic" }}>Computing stats...</div>;
      }
      return <StatsCard {...(args as any)} />;
    },
  });

  useCopilotAction({
    name: "renderGrowthCard",
    description:
      "Display a growth rate card. Use this after calling calculate_growth_rate to visualize the result.",
    parameters: [
      { name: "title", type: "string", description: "Card title" },
      { name: "old_value", type: "number", description: "Starting value" },
      { name: "new_value", type: "number", description: "Ending value" },
      { name: "absolute_change", type: "number", description: "Absolute change" },
      { name: "growth_rate_pct", type: "number", description: "Growth rate percentage" },
      { name: "direction", type: "string", description: "increase, decrease, or no change" },
    ],
    handler: async (args) => args,
    render: ({ args, status }) => {
      if (status === "inProgress" && !args.old_value) {
        return <div style={{ color: "#8888a0", padding: "0.75rem", fontStyle: "italic" }}>Computing growth...</div>;
      }
      return <GrowthCard {...(args as any)} />;
    },
  });

  useCopilotAction({
    name: "renderDataTable",
    description:
      "Display a data table. Use this after calling sort_data or filter_data to show the results as a table.",
    parameters: [
      { name: "title", type: "string", description: "Table title" },
      {
        name: "rows",
        type: "object[]",
        description: "Array of data rows",
        attributes: [
          { name: "label", type: "string", description: "Row label" },
          { name: "value", type: "number", description: "Numeric value" },
          { name: "rank", type: "number", description: "Rank (optional)" },
          { name: "percentage", type: "number", description: "Percentage (optional)" },
        ],
      },
    ],
    handler: async (args) => args,
    render: ({ args, status }) => {
      if (status === "inProgress" && (!args.rows || args.rows.length === 0)) {
        return <div style={{ color: "#8888a0", padding: "0.75rem", fontStyle: "italic" }}>Building table...</div>;
      }
      return <DataTable title={args.title} rows={args.rows ?? []} />;
    },
  });

  useCopilotAction({
    name: "renderCorrelationCard",
    description:
      "Display a correlation result card. Use this after calling calculate_correlation to visualize the result.",
    parameters: [
      { name: "title", type: "string", description: "Card title" },
      { name: "correlation_coefficient", type: "number", description: "Pearson r value" },
      { name: "strength", type: "string", description: "strong, moderate, or weak" },
      { name: "direction", type: "string", description: "positive, negative, or none" },
      { name: "interpretation", type: "string", description: "Human-readable interpretation" },
    ],
    handler: async (args) => args,
    render: ({ args, status }) => {
      if (status === "inProgress" && !args.correlation_coefficient) {
        return <div style={{ color: "#8888a0", padding: "0.75rem", fontStyle: "italic" }}>Computing correlation...</div>;
      }
      return <CorrelationCard {...(args as any)} />;
    },
  });

  useCopilotAction({
    name: "renderLineChart",
    description:
      "Render a line chart in the chat. Use this for trends over time, sequential data, or any data where the progression between points matters (e.g. monthly sales, stock prices, temperature over days).",
    parameters: [
      {
        name: "title",
        type: "string",
        description: "Title displayed above the chart",
      },
      {
        name: "data",
        type: "object[]",
        description: "Ordered array of data points",
        attributes: [
          { name: "label", type: "string", description: "X-axis label (e.g. month, date, category)" },
          { name: "value", type: "number", description: "Numeric value at this point" },
        ],
      },
      {
        name: "color",
        type: "string",
        description: "Optional hex color for the line (default #6366f1)",
      },
    ],
    handler: async (args) => args,
    render: ({ args, status }) => {
      if (status === "inProgress" && (!args.data || args.data.length === 0)) {
        return (
          <div style={{ color: "#8888a0", padding: "0.75rem", fontStyle: "italic" }}>
            Building chart...
          </div>
        );
      }
      return <LineChart title={args.title} data={args.data ?? []} color={args.color} />;
    },
  });

  return (
    <main>
      <div className="hero">
        <div className="badge">⚡ Live Demo</div>

        <h1>Google ADK Chat</h1>

        <p className="subtitle">
          A full-stack AI chat powered by Google ADK on the backend,
          connected to CopilotKit via the AG-UI protocol.
        </p>

        <div className="stack-cards">
          <div className="stack-card">
            <span className="icon">🤖</span>
            <span className="label">Backend</span>
            <span className="name">Google ADK</span>
            <span className="desc">
              LlmAgent powered by Gemini 2.5 Flash running in a FastAPI server
            </span>
          </div>

          <div className="connector">→</div>

          <div className="stack-card">
            <span className="icon">🔗</span>
            <span className="label">Connector</span>
            <span className="name">AG-UI Protocol</span>
            <span className="desc">
              Open protocol streaming events between the agent and the frontend
            </span>
          </div>

          <div className="connector">→</div>

          <div className="stack-card">
            <span className="icon">💬</span>
            <span className="label">Frontend</span>
            <span className="name">CopilotKit</span>
            <span className="desc">
              React-based chat UI with real-time streaming via Next.js
            </span>
          </div>
        </div>

        <div className="status-bar">
          <div className="title">Service Status</div>
          <div className="status-row">
            <span className="dot green"></span>
            <span>Next.js frontend — localhost:3000</span>
          </div>
          <div className="status-row">
            <span className="dot blue"></span>
            <span>CopilotKit runtime — /api/copilotkit</span>
          </div>
          <div className="status-row">
            <span className="dot yellow"></span>
            <span>ADK backend — localhost:8000 (start separately)</span>
          </div>
        </div>

        <div className="hint">
          <strong>👉 Open the chat sidebar</strong> on the right to start
          talking to your Google ADK agent.
        </div>
      </div>

      <CopilotSidebar
        clickOutsideToClose={false}
        defaultOpen={true}
        labels={{
          title: "ADK Assistant",
          initial:
            "👋 Hi! I'm your Google ADK agent powered by Gemini.\n\nAsk me anything — coding, analysis, writing, or general questions.\n\nThis chat is connected via the AG-UI protocol.",
        }}
      />
    </main>
  );
}
