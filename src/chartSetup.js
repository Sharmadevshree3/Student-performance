// Chart.js only draws what you register. These are the chart parts we use.
import {
  Chart, BarElement, PointElement, LineElement, RadialLinearScale,
  CategoryScale, LinearScale, Filler, Tooltip, Legend
} from "chart.js";

Chart.register(BarElement, PointElement, LineElement, RadialLinearScale,
  CategoryScale, LinearScale, Filler, Tooltip, Legend);