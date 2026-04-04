import { useState } from "react";
import { publications } from "~/data/publications";

const ITEMS_PER_TAB = 5;
const TOTAL_TABS = 5;

// Flatten all publications into one ordered list for display
const allPublications = [
  ...publications.filter(p => p.type === "international" || p.type === "conference"),
  ...publications.filter(p => p.type === "ugccare"),
  ...publications.filter(p => p.type === "bookchapter"),
];

const tabData = Array.from({ length: TOTAL_TABS }, (_, i) =>
  allPublications.slice(i * ITEMS_PER_TAB, (i + 1) * ITEMS_PER_TAB)
);

export function usePublicationsTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return {
    activeTab,
    setActiveTab,
    tabs: tabData,
    currentPublications: tabData[activeTab] ?? [],
    totalTabs: TOTAL_TABS,
  };
}
