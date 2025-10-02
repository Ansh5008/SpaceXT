import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface FilterTabsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function FilterTabs({ activeFilter, onFilterChange }: FilterTabsProps) {
  return (
    <Tabs value={activeFilter} onValueChange={onFilterChange}>
      <TabsList className="grid w-full grid-cols-5" data-testid="tabs-filter">
        <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
        <TabsTrigger value="X" data-testid="tab-x">X-Class</TabsTrigger>
        <TabsTrigger value="M" data-testid="tab-m">M-Class</TabsTrigger>
        <TabsTrigger value="C" data-testid="tab-c">C-Class</TabsTrigger>
        <TabsTrigger value="B" data-testid="tab-b">B-Class</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
