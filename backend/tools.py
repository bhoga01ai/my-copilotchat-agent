# -*- coding: utf-8 -*-
"""Common data analysis tools for the ADK agent."""

import statistics
from typing import Any


def calculate_statistics(numbers: list[float]) -> dict[str, Any]:
    """Calculate descriptive statistics for a list of numbers.

    Args:
        numbers: A list of numeric values to analyze.

    Returns:
        A dictionary with count, sum, mean, median, mode, std_dev, min, max, and range.
    """
    if not numbers:
        return {"error": "Empty list provided."}
    n = len(numbers)
    sorted_nums = sorted(numbers)
    mean = statistics.mean(numbers)
    median = statistics.median(numbers)
    std_dev = round(statistics.stdev(numbers), 4) if n > 1 else 0.0
    try:
        mode = statistics.mode(numbers)
    except statistics.StatisticsError:
        mode = None
    return {
        "count": n,
        "sum": round(sum(numbers), 4),
        "mean": round(mean, 4),
        "median": round(median, 4),
        "mode": mode,
        "std_dev": std_dev,
        "min": sorted_nums[0],
        "max": sorted_nums[-1],
        "range": round(sorted_nums[-1] - sorted_nums[0], 4),
    }


def calculate_growth_rate(old_value: float, new_value: float) -> dict[str, Any]:
    """Calculate the percentage growth rate between two values.

    Args:
        old_value: The starting / baseline value.
        new_value: The ending / current value.

    Returns:
        A dictionary with the absolute change, growth rate percentage, and direction.
    """
    if old_value == 0:
        return {"error": "old_value cannot be zero (division by zero)."}
    change = new_value - old_value
    rate = round((change / abs(old_value)) * 100, 2)
    return {
        "old_value": old_value,
        "new_value": new_value,
        "absolute_change": round(change, 4),
        "growth_rate_pct": rate,
        "direction": "increase" if rate > 0 else ("decrease" if rate < 0 else "no change"),
    }


def calculate_percentages(
    items: list[dict[str, Any]]
) -> list[dict[str, Any]]:
    """Convert raw counts into percentages of the total.

    Args:
        items: A list of dicts each with 'label' (str) and 'value' (number) keys.

    Returns:
        The same list with an added 'percentage' field on each item.
    """
    total = sum(item["value"] for item in items)
    if total == 0:
        return [{"error": "Total is zero, cannot compute percentages."}]
    return [
        {
            "label": item["label"],
            "value": item["value"],
            "percentage": round((item["value"] / total) * 100, 2),
        }
        for item in items
    ]


def sort_data(
    items: list[dict[str, Any]], order: str = "descending"
) -> list[dict[str, Any]]:
    """Sort a list of {label, value} items by their value.

    Args:
        items: A list of dicts each with 'label' (str) and 'value' (number) keys.
        order: Sort order — 'ascending' or 'descending' (default).

    Returns:
        The sorted list with a 'rank' field added to each item.
    """
    reverse = order.lower() != "ascending"
    sorted_items = sorted(items, key=lambda x: x["value"], reverse=reverse)
    return [
        {**item, "rank": idx + 1}
        for idx, item in enumerate(sorted_items)
    ]


def filter_data(
    items: list[dict[str, Any]],
    threshold: float,
    condition: str = "above",
) -> list[dict[str, Any]]:
    """Filter a list of {label, value} items by a numeric threshold.

    Args:
        items: A list of dicts each with 'label' (str) and 'value' (number) keys.
        threshold: The numeric cutoff value.
        condition: 'above' (value > threshold) or 'below' (value < threshold).

    Returns:
        The filtered list of items that match the condition.
    """
    if condition.lower() == "above":
        return [item for item in items if item["value"] > threshold]
    elif condition.lower() == "below":
        return [item for item in items if item["value"] < threshold]
    else:
        return [{"error": f"Unknown condition '{condition}'. Use 'above' or 'below'."}]


def calculate_correlation(
    x_values: list[float], y_values: list[float]
) -> dict[str, Any]:
    """Calculate the Pearson correlation coefficient between two numeric series.

    Args:
        x_values: First list of numeric values.
        y_values: Second list of numeric values (same length as x_values).

    Returns:
        A dictionary with the correlation coefficient and interpretation.
    """
    if len(x_values) != len(y_values):
        return {"error": "x_values and y_values must have the same length."}
    if len(x_values) < 2:
        return {"error": "At least 2 data points are required."}
    try:
        r = round(statistics.correlation(x_values, y_values), 4)
    except AttributeError:
        n = len(x_values)
        mx, my = sum(x_values) / n, sum(y_values) / n
        num = sum((x - mx) * (y - my) for x, y in zip(x_values, y_values))
        denom = (
            sum((x - mx) ** 2 for x in x_values) *
            sum((y - my) ** 2 for y in y_values)
        ) ** 0.5
        r = round(num / denom, 4) if denom != 0 else 0.0

    if abs(r) >= 0.8:
        strength = "strong"
    elif abs(r) >= 0.5:
        strength = "moderate"
    else:
        strength = "weak"
    direction = "positive" if r > 0 else ("negative" if r < 0 else "none")
    return {
        "correlation_coefficient": r,
        "strength": strength,
        "direction": direction,
        "interpretation": f"{strength.capitalize()} {direction} correlation (r = {r})",
    }
