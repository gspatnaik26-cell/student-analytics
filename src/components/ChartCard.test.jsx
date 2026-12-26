import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChartCard from "./ChartCard";

describe("ChartCard", () => {
  it("renders the title heading, accessible region, and children", () => {
    render(
      <ChartCard title="Department-wise Average Marks">
        <div data-testid="chart-content">Chart Placeholder</div>
      </ChartCard>
    );

    const region = screen.getByRole("region", {
      name: "Department-wise Average Marks",
    });
    const heading = screen.getByRole("heading", {
      level: 3,
      name: "Department-wise Average Marks",
    });

    expect(region).toBeInTheDocument();
    expect(region).toHaveClass("chart-card");
    expect(region).toHaveAttribute("aria-labelledby", heading.id);
    expect(region.querySelector(".chart-card-subtitle")).not.toBeInTheDocument();
    expect(region.querySelector(".chart-card-action")).not.toBeInTheDocument();
    expect(screen.getByTestId("chart-content")).toHaveTextContent(
      "Chart Placeholder"
    );
  });

  it("merges a custom className without extra whitespace", () => {
    render(
      <ChartCard title="Pass/Fail" className="wide-card" data-testid="card">
        <p>Pie Chart</p>
      </ChartCard>
    );

    const card = screen.getByTestId("card");
    expect(card.className).toBe("chart-card wide-card");
  });

  it("renders optional subtitle and action when provided", () => {
    render(
      <ChartCard
        title="Semester Trends"
        subtitle="Average marks per semester"
        action={<button type="button">Export</button>}
      >
        <p>Line Chart</p>
      </ChartCard>
    );

    expect(screen.getByText("Average marks per semester")).toHaveClass(
      "chart-card-subtitle"
    );
    expect(screen.getByRole("button", { name: "Export" })).toBeInTheDocument();
  });

  it("omits heading and aria-labelledby when title is missing or blank", () => {
    render(
      <ChartCard title="   " data-testid="untitled-card">
        <p>Standalone Chart</p>
      </ChartCard>
    );

    const card = screen.getByTestId("untitled-card");
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(card).not.toHaveAttribute("aria-labelledby");
    expect(screen.getByText("Standalone Chart")).toBeInTheDocument();
  });

  it("forwards extra attributes and respects an explicit aria-label override", () => {
    render(
      <ChartCard
        title="Average Marks"
        id="dept-chart"
        aria-label="Custom Department Chart"
      >
        <p>Bar Chart</p>
      </ChartCard>
    );

    const card = screen.getByRole("region", {
      name: "Custom Department Chart",
    });
    expect(card).toHaveAttribute("id", "dept-chart");
    expect(card).not.toHaveAttribute("aria-labelledby");
  });
});
