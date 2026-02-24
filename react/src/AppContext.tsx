import { createContext } from "react";
export type Currency = "USD" | "EUR" | "INR";
export interface AppContextType {
  currency: Currency;
}
export const AppContext = createContext<AppContextType | null>(null);
