import { salesData, SalesData } from "./payload";
import type { RegionSales } from "./payload";

type MappedSalesItem = {
  region: string;
  total: number;
  orders: number;
  avgOrder: number;
  regionGrowth: string;
  sliceDate: string;
  status: "success" | "warning";
};


const salesMapper = (data: SalesData): MappedSalesItem[] => {
  const totals = Object.values(data).map((item: RegionSales) => item.total);
  const minTotal = Math.min(...totals);
  const maxTotal = Math.max(...totals);
  const range = maxTotal - minTotal;

  return Object.entries(data).map(([key, value]: [string, RegionSales]) => {
    const region = key.charAt(0).toUpperCase() + key.slice(1);

    const growthPercent =
      range > 0 ? Math.round(((value.total - minTotal) / range) * 100) : 0;
    const regionGrowth = `+${growthPercent}%`;

    const sliceDate = new Date(value.sliceDate).toISOString();

    const status: "success" | "warning" =
      value.orders >= 30 ? "success" : "warning";

    return {
      region,
      total: value.total,
      orders: value.orders,
      avgOrder: value.avgOrder,
      regionGrowth,
      sliceDate,
      status,
    };
  });
};

const result = salesMapper(salesData);
console.log(JSON.stringify(result));
