import type { CSSProperties, ReactNode } from "react";

export type RelayAgent = {
  id: string;
  name: string;
  task?: string;
  icon?: ReactNode;
  color?: string;
  disabled?: boolean;
};

export type AgentRelayProps = {
  agents?: RelayAgent[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  label?: string;
  width?: number;
  spacing?: number;
  duration?: number;
  showTasks?: boolean;
  colored?: boolean;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
};

declare const AgentRelay: (props: AgentRelayProps) => JSX.Element | null;
export default AgentRelay;
