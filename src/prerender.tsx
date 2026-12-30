import { renderToString } from "react-dom/server";
import Index from "@/pages/Index";
import Fa from "@/pages/Fa";

export const en = renderToString(<Index />);
export const fa = renderToString(<Fa />);
